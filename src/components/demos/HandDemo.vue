<script setup>
import { computed,ref } from 'vue'
import {PhSparkle} from '@phosphor-icons/vue'
// A short exercise in the follow-play rules. Each hand has one or more legal replies.
const rounds = [
  { lead:['7♦','7♠'], hand:['3♥','5♣','6♠','6♦','8♣','8♥','J♠','K♥'], hint:[4,5], name:'对子' },
  { lead:['4♣','5♠','6♥','7♦','8♠'],hand:['3♣','5♥','6♠','7♣','8♦','9♥','J♠','A♥'],hint:[1,2,3,4,5],name:'顺子' },
  { lead:['9♦','9♠','9♥','5♠'],hand:['3♥','3♣','6♠','8♥','J♥','J♦','J♠','K♦'],hint:[0,4,5,6],name:'三带一' }
]
const index=ref(0)
const game=computed(()=>rounds[index.value])
const pick=ref([])
const success=ref(false)
const note=ref('')
const value=card=>['3','4','5','6','7','8','9','10','J','Q','K','A','2'].indexOf(card.slice(0,-1))
function tap(i) {
  note.value=''
  pick.value=pick.value.includes(i)?pick.value.filter(k=>k!==i):[...pick.value,i]
}
function submit() {
  const cards=pick.value.map(i=>value(game.value.hand[i])).sort((a,b)=>a-b)
  const goal=value(game.value.lead[0])
  if(cards.length!==game.value.lead.length){note.value='请选 '+game.value.lead.length+' 张牌，跟出'+game.value.name+'。';return}
  let strength
  if(index.value===0 && cards[0]===cards[1])strength=cards[0]
  if(index.value===1 && cards.every((v,i)=>v===cards[0]+i))strength=cards[0]
  if(index.value===2)strength=cards.find(v=>cards.filter(c=>c===v).length===3)
  if(strength===undefined)note.value='牌型不对，请跟出'+game.value.name+'。'
  else if(strength<=goal)note.value='牌型对了，还需要更大的点数。'
  else {success.value=true;note.value=index.value===2?'三种牌型全部通过！':'出牌成功，压过了上家。'}
}
function next(){
  index.value=(index.value+1)%rounds.length
  note.value=''
  pick.value=[]
  success.value=false
}
</script>
<template>
<div class="game">
  <div class="bar">跟牌练习 <span>{{game.name}} · {{index+1}} / 3</span></div>
  <div class="felt" :key="index">
    <small>{{success?'你的出牌':'上家出牌'}}</small>
    <div class="table">
      <i v-for="c in (success?game.hand.filter((_,i)=>pick.includes(i)):game.lead)" :key="c" :class="{red:/♦|♥/.test(c)}">{{c}}</i>
    </div>
    <div class="cards">
      <button v-for="(card,i) in game.hand" :key="card" :aria-pressed="pick.includes(i)" :disabled="success" :class="{red:/♦|♥/.test(card),played:success&&pick.includes(i)}" @click="tap(i)">
        <b>{{card.slice(0,-1)}}</b>{{card.slice(-1)}}
      </button>
    </div>
  </div>
  <div class="pad">
    <p aria-live="polite">{{note||'选出更大的一手'+game.name+'，再点出牌。'}}</p>
    <div class="row" v-if="!success">
      <button @click="pick=game.hint;note='已选中一组可出的牌。'"><PhSparkle/> 提示</button>
      <button @click="pick=[];note=''">重选</button>
      <button class="primary" @click="submit">出牌</button>
    </div>
    <button v-else class="primary" @click="next">{{index===2?'再玩一次':'下一手'}}</button>
  </div>
</div>
</template>
<style scoped>
.felt { background:radial-gradient(ellipse at top,#1e635b,#0a2e39 88%); text-align:center; padding:16px 12px 20px; }
.table,.cards { display:flex; align-items:center; justify-content:center; padding-top:9px; }
.table i,.cards button { font:600 clamp(15px,2vw,25px)/1.2 Georgia,serif; background:#fffbf0; color:#182030; box-shadow:0 7px 15px #02172455; border:1px solid #b7b7b7; border-radius:7px; }
.table i { padding:10px 6px 26px; margin:0 2px; }
.cards { margin-top:29px; }
.cards button { display:flex; align-items:flex-start; flex-direction:column; gap:0; justify-content:start; width:15%; margin:0 -1.6%; aspect-ratio:.65; padding:7px 0 0 1.5%; transition:transform .26s; }
.cards button[aria-pressed=true] { transform:translateY(-20%); background:#ffdf96; box-shadow:0 0 18px #ffdf9644; }
.cards button.played { opacity:0; transform:translateY(-70%); }
.cards button:focus-visible { z-index:1; }
.table i.red,.cards button.red { color:#c43445; }
.pad p { margin-bottom:14px; }
.row .primary { margin-left:auto; }
</style>
