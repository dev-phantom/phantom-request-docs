import { readdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

function processDir(dir) {
    const files = readdirSync(dir, { withFileTypes: true });
    for (const file of files) {
        const fullPath = join(dir, file.name);
        if (file.isDirectory()) {
            processDir(fullPath);
        } else if (file.name.endsWith('.md')) {
            let content = readFileSync(fullPath, 'utf8');
            let original = content;

            content = content.replace(/axiosOptions/g, 'fetchOptions');
            content = content.replace(/AxiosRequestConfig/g, 'FetchOptions');
            content = content.replace(/Axios options/gi, 'Fetch options');
            content = content.replace(/Axios config/gi, 'Fetch config');
            content = content.replace(/Axios/g, 'Fetch');
            content = content.replace(/axios/g, 'fetch');
            content = content.replace(/restOptions/g, 'fetchOptions'); // get-request.md used restOptions incorrectly

            if (content !== original) {
                writeFileSync(fullPath, content, 'utf8');
                console.log(`Updated: ${fullPath}`);
            }
        }
    }
}

processDir('c:/Users/PC/Documents/phantom-request-docs/docs');
