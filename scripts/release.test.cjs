'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const {releaseReader}=require('./release.cjs');
const site='https://primary.example';
const pause=async()=>{};
test('network timeouts and busy releases retry with a bounded wait',async()=>{
  let attempts=0;
  const read=releaseReader(site,{},async(url,options)=>{
    assert.equal(options.redirect,'error');
    assert.equal(url.href,site+'/asset');
    if(++attempts===1) throw Error('timeout');
    if(attempts===2) return new Response(null,{status:503});
    return new Response('ok');
  },pause);
  assert.equal((await read('asset')).toString(),'ok');
  assert.equal(attempts,3);
});
test('a missing asset moves straight to the configured backup',async()=>{
  const requests=[];
  const read=releaseReader(site,{PORTFOLIO_BACKUP_SOURCE:'https://backup.example'},async url=>{
    requests.push(url.origin);
    return url.origin===site?new Response(null,{status:404}):new Response('copy');
  },pause);
  assert.equal((await read('asset')).toString(),'copy');
  assert.deepEqual(requests,[site,'https://backup.example']);
});
test('a local build never reaches the network',async()=>{
  let requests=0;
  const read=releaseReader(site,{PORTFOLIO_LOCAL_SOURCE:__dirname},()=>{requests++},pause);
  assert.ok((await read('release.cjs')).length>0);
  await assert.rejects(read('missing.example'),/ENOENT/);
  assert.equal(requests,0);
});
test('invalid origins and persistent outages fail clearly',async()=>{
  assert.throws(()=>releaseReader('http://primary.example',{}),/HTTPS/);
  assert.throws(()=>releaseReader(site,{PORTFOLIO_BACKUP_SOURCE:'https://name@invalid.example'}),/credentials/);
  let count=0;
  const read=releaseReader(site,{},async()=>{count++;throw Error('unavailable')},pause);
  await assert.rejects(read('asset'),/PORTFOLIO_LOCAL_SOURCE/);
  assert.equal(count,3);
});
