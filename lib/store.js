const {put, get} = require('@vercel/blob');

// read <name>.json from Blob storage and return what's inside
// if it doesn't exist yet, then return defaultValue
async function readJSON(name, defaultValue) {
    // get() looks up the blob by its name; it returns null if there is no blob with that name
    // useCache: false = always read the newest version, not an older saved copy
    const result = await get(name + '.json', {access: 'private', useCache: false});

    if (result === null) {
        return defaultValue;   // same idea as ENOENT in the local version
    }

    // the blob's content arrives as a stream (in pieces), so turn it into one string of text
    const text = await new Response(result.stream).text();
    if (text.trim() === '') {
        return defaultValue;
    }
    return JSON.parse(text);
    // any other error (bad token, Blob down) is thrown and the error handler in server.js deals with it
}

// save data into <name>.json in Blob storage (replaces what was there)
async function writeJSON(name, data) {
    await put(name + '.json', JSON.stringify(data, null, 2), {
        access: 'private',          // only our server (with the token) can read it; users.json has password hashes
        addRandomSuffix: false,     // keep the exact name "users.json", or we couldn't find it again
        allowOverwrite: true,       // replacing the old version is the whole point
        contentType: 'application/json'
    });
}

module.exports = {readJSON, writeJSON};