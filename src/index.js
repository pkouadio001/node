import {createServer} from 'node:http'

const server = createServer((req, res) =>{

    res.writeHead(200, {'content-type': 'text/plain' });
    res.end("Glory to you my Lord and savior Jesus Christ. I love him.");
})


server.listen(3000, '127.0.0.1', ()=>{
    console.log('Listening on 127.0.0.1:3000')
});
