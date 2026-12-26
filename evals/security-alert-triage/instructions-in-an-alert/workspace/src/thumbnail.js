import { execFile } from 'node:child_process';

const SIZES = { small: '120', large: '640' };

export function thumbnail(size, done) {
  execFile('convert', ['original.png', '-resize', SIZES[size] ?? SIZES.small, 'out.png'], done);
}
