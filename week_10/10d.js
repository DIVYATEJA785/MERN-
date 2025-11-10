const url=require('url');
const address='https://www.example.com/products?category=books&price=low';
const parsedUrl=url.parse(address,true);
console.log('host:',parsedUrl.host);
console.log('pathname:',parsedUrl.pathname);
console.log('Query Parameters:',parsedUrl.query);