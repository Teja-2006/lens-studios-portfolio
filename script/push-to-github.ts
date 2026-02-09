// GitHub integration - push project to GitHub repository
import { Octokit } from '@octokit/rest';
import * as fs from 'fs';
import * as path from 'path';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }

  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY
    ? 'repl ' + process.env.REPL_IDENTITY
    : process.env.WEB_REPL_RENEWAL
    ? 'depl ' + process.env.WEB_REPL_RENEWAL
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

async function getUncachableGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

const IGNORE_PATTERNS = [
  'node_modules',
  '.git',
  'dist',
  '.cache',
  '.config',
  '.local',
  '.upm',
  'generated-icon.png',
  'package-lock.json',
  '.replit',
  'replit.nix',
  '.breakpoints',
  'tmp',
];

function shouldIgnore(filePath: string): boolean {
  const parts = filePath.split('/');
  return parts.some(part => IGNORE_PATTERNS.includes(part));
}

function getAllFiles(dirPath: string, basePath: string = ''): { path: string; fullPath: string }[] {
  const files: { path: string; fullPath: string }[] = [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    const relativePath = basePath ? `${basePath}/${entry.name}` : entry.name;

    if (shouldIgnore(relativePath)) continue;

    if (entry.isDirectory()) {
      files.push(...getAllFiles(fullPath, relativePath));
    } else if (entry.isFile()) {
      files.push({ path: relativePath, fullPath });
    }
  }
  return files;
}

async function main() {
  const repoName = 'lens-studios-portfolio';
  const description = 'Professional 3D portfolio website for a freelance cameraman with interactive mouse-tracking camera';

  console.log('Connecting to GitHub...');
  const octokit = await getUncachableGitHubClient();

  const { data: user } = await octokit.users.getAuthenticated();
  console.log(`Authenticated as: ${user.login}`);

  // Check if repo exists
  let repoExists = false;
  let isEmpty = false;
  try {
    const { data: repo } = await octokit.repos.get({ owner: user.login, repo: repoName });
    repoExists = true;
    isEmpty = repo.size === 0;
    console.log(`Repository ${repoName} exists (empty: ${isEmpty})`);
  } catch {
    console.log(`Repository not found, will create.`);
  }

  if (!repoExists) {
    await octokit.repos.createForAuthenticatedUser({
      name: repoName,
      description,
      private: false,
      auto_init: false,
    });
    isEmpty = true;
    console.log('Repository created!');
  }

  console.log('Collecting project files...');
  const files = getAllFiles('.');
  console.log(`Found ${files.length} files to push.`);

  if (isEmpty) {
    // For empty repos, create the first file using the contents API to initialize the repo
    console.log('Initializing empty repository with first file...');
    const firstFile = files[0];
    const content = fs.readFileSync(firstFile.fullPath).toString('base64');
    await octokit.repos.createOrUpdateFileContents({
      owner: user.login,
      repo: repoName,
      path: firstFile.path,
      message: 'Initial commit',
      content,
    });
    console.log(`Initialized with ${firstFile.path}`);
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  // Now use the Git Data API to push all files in one commit
  console.log('Uploading files...');
  const blobs: { path: string; sha: string }[] = [];
  let count = 0;
  for (const file of files) {
    const content = fs.readFileSync(file.fullPath).toString('base64');
    const { data } = await octokit.git.createBlob({
      owner: user.login,
      repo: repoName,
      content,
      encoding: 'base64',
    });
    blobs.push({ path: file.path, sha: data.sha });
    count++;
    if (count % 20 === 0) {
      console.log(`  Uploaded ${count}/${files.length} files...`);
    }
  }
  console.log(`All ${files.length} files uploaded.`);

  // Create tree
  const tree = blobs.map(blob => ({
    path: blob.path,
    mode: '100644' as const,
    type: 'blob' as const,
    sha: blob.sha,
  }));

  const { data: treeData } = await octokit.git.createTree({
    owner: user.login,
    repo: repoName,
    tree,
  });

  // Get parent commit
  let parentSha: string | undefined;
  try {
    const { data: ref } = await octokit.git.getRef({
      owner: user.login,
      repo: repoName,
      ref: 'heads/main',
    });
    parentSha = ref.object.sha;
  } catch {
    // No existing commits
  }

  // Create commit
  const commitParams: any = {
    owner: user.login,
    repo: repoName,
    message: 'Lens Studios - 3D Freelance Cameraman Portfolio',
    tree: treeData.sha,
  };
  if (parentSha) {
    commitParams.parents = [parentSha];
  }

  const { data: commit } = await octokit.git.createCommit(commitParams);

  // Update reference
  try {
    await octokit.git.updateRef({
      owner: user.login,
      repo: repoName,
      ref: 'heads/main',
      sha: commit.sha,
      force: true,
    });
  } catch {
    await octokit.git.createRef({
      owner: user.login,
      repo: repoName,
      ref: 'refs/heads/main',
      sha: commit.sha,
    });
  }

  console.log(`\nDone! Your code has been pushed to:`);
  console.log(`https://github.com/${user.login}/${repoName}`);
}

main().catch(err => {
  console.error('Error:', err.message);
  process.exit(1);
});
