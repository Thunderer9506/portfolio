const BASE = `https://api.counterapi.dev/v1/naruto-uzumaki-portfolio/appreciations`;

async function getCurrentCount() {
  try{
    const res = await fetch(`${BASE}/`);
    const data = await res.json();
    return data.count;
  } catch (error) {
    console.error('Error fetching appreciation count:', error);
    console.error('Try turning off the adblocker');
    return 0;
  }
}

async function incrementCounter() {
  try{
    const res = await fetch(`${BASE}/up`);
    const data = await res.json();
    return data.count;
  } catch (error) {
    console.error('Error incrementing appreciation count:', error);
    console.error('Try turning off the adblocker');
    return 0;
  }
}

export { getCurrentCount, incrementCounter };