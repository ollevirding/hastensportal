const chessGlyph={K:'♔',Q:'♕',R:'♖',B:'♗',N:'♘',P:'♙',k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟︎'};
const xy=i=>[i%8,Math.floor(i/8)], idx=(x,y)=>x>=0&&x<8&&y>=0&&y<8?y*8+x:-1, color=p=>!p?0:p===p.toUpperCase()?1:-1;
const straight=[[1,0],[-1,0],[0,1],[0,-1]],diag=[[1,1],[1,-1],[-1,1],[-1,-1]],knight=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
function pseudoChess(b,side,attack=false){let moves=[];for(let i=0;i<64;i++){let p=b[i];if(color(p)!==side)continue;let [x,y]=xy(i),type=p.toLowerCase();let add=j=>{if(j<0||(!attack&&(color(b[j])===side||b[j]?.toLowerCase()==='k')))return;if(!attack&&type==='p'&&Math.floor(j/8)===(side===1?0:7)){for(let pr of ['q','r','b','n'])moves.push([i,j,pr]);}else moves.push([i,j])};if(type==='p'){for(let dx of [-1,1]){let j=idx(x+dx,y-side);if(j>=0&&(attack||color(b[j])===-side))add(j)}if(!attack){let j=idx(x,y-side);if(j>=0&&!b[j]){add(j);let k=idx(x,y-2*side);if(y===(side===1?6:1)&&!b[k])add(k)}}}else{let dirs=type==='r'?straight:type==='b'?diag:type==='n'?knight:[...straight,...diag];for(let [dx,dy] of dirs){for(let z=1;z<=('k n'.includes(type)?1:7);z++){let j=idx(x+dx*z,y+dy*z);if(j<0)break;add(j);if(b[j])break}}}}return moves}
function moveChess(b,m){let n=b.slice();n[m[1]]=m[2]?(color(b[m[0]])===1?m[2].toUpperCase():m[2]):b[m[0]];n[m[0]]='';return n}
function inCheck(b,s){let k=b.indexOf(s===1?'K':'k');return k<0||pseudoChess(b,-s,true).some(m=>m[1]===k)}
function legalChess(b,s){return pseudoChess(b,s).filter(m=>!inCheck(moveChess(b,m),s))}
function isMate(b,s){return inCheck(b,s)&&!legalChess(b,s).length}
function mateMoves(b,side=1){return legalChess(b,side).filter(m=>isMate(moveChess(b,m),-side))}
function winningMoves(b,depth){if(depth===1)return mateMoves(b);return legalChess(b,1).filter(m=>{let n=moveChess(b,m),replies=legalChess(n,-1);return isMate(n,-1)||replies.length>0&&replies.every(r=>hasMate(moveChess(n,r)))})}
function squareName(i){return 'abcdefgh'[i%8]+(8-Math.floor(i/8))}
function hasMate(b,side=1){for(let m of legalChess(b,side)){let n=moveChess(b,m);if(inCheck(n,-side)&&!legalChess(n,-side).length)return true}return false}
