'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');
const {setTimeout: wait} = require('node:timers/promises');

// Fetch only the build's fixed release filenames. Keep all integrity checks in build.cjs.
function releaseReader(site, env=process.env, request=fetch, delay=wait) {
  if(env.PORTFOLIO_LOCAL_SOURCE){
    return name=>fs.readFile(path.join(env.PORTFOLIO_LOCAL_SOURCE,name));
  }
  const sources=[env.PORTFOLIO_SOURCE || site,env.PORTFOLIO_BACKUP_SOURCE]
    .filter(Boolean).map(value=>{
      const url=new URL(value);
      if(url.protocol!=='https:'||url.username||url.password||url.pathname!=='/'||url.search||url.hash)
        throw Error('Use an HTTPS origin without credentials, a path or a query.');
      return url;
    });
  return async name=>{
    let reason;
    for(const source of sources){
      for(let attempt=0;attempt<3;attempt++){
        if(attempt) await delay(400*attempt);
        try{
          const response=await request(new URL('/'+name,source),{
            redirect:'error',signal:AbortSignal.timeout(12000)
          });
          if(response.ok) return Buffer.from(await response.arrayBuffer());
          reason='HTTP '+response.status;
          await response.body?.cancel();
          if(response.status<500 && ![408,429].includes(response.status)) break;
        }catch{
          reason='network error or timeout';
        }
      }
    }
    throw Error('Could not load '+name+' ('+reason+'). Supply an intact release using PORTFOLIO_LOCAL_SOURCE or PORTFOLIO_BACKUP_SOURCE.');
  };
}
module.exports={releaseReader};
