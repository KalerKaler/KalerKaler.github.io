export async function fetchLastFm(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Last.fm request failed: ${response.status}`);
    }

    const data = await response.json();
    if (data.error) {
        throw new Error(data.message || 'Last.fm API request failed');
    }

    return data;
}
