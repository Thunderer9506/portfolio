function randomNumberGenerator(max){
  return Math.floor(Math.random() * max)+1;
}


function getFileName() {
    const modules = import.meta.glob('/public/**/*', { eager: false });
    const banners = Object.keys(modules)
        .filter(path => path.startsWith(`/public/banners/`))
        .map(path => path.split('/').pop());
    
    const pfps = Object.keys(modules)
        .filter(path => path.startsWith(`/public/pfps/`))
        .map(path => path.split('/').pop());
    
    return { banners: banners[randomNumberGenerator(banners.length - 1)], pfps: pfps[randomNumberGenerator(pfps.length - 1)] };
}

export default getFileName;