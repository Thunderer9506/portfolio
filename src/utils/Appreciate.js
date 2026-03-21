const BASE = `https://api.counterapi.dev/v1/naruto-uzumaki-portfolio/appreciations`;

async function getCurrentCount() {
  const res = await fetch(`${BASE}/`);
  const data = await res.json();
  return data.count;
}

async function incrementCounter() {
  const res = await fetch(`${BASE}/up`);
  const data = await res.json();
  return data.count;
}

export { getCurrentCount, incrementCounter };