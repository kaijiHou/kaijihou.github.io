import tower from '../assets/scenes/structure.webp'
import towerPlan from '../assets/scenes/orbit.webp'
import museum from '../assets/scenes/museum.webp'
import museumPlan from '../assets/scenes/museum-plan.webp'
import station from '../assets/scenes/station.webp'
import stationPlan from '../assets/scenes/station-plan.webp'

// Each pair is a visual explanation, separate from the research data.
// Feature coordinates are in the 828 × 462 artwork coordinate system.
export const places=[
  {id:'tower',short:'黄鹤楼',name:'黄鹤楼',photo:tower,plan:towerPlan,feature:'金色屋顶与层叠飞檐',order:[1,0,2],
    points:[['屋脊',459,60,468,239],['飞檐',546,65,548,72],['石阶',527,420,423,374]]},
  {id:'museum',short:'琴台馆',name:'武汉美术馆（琴台馆）',photo:museum,plan:museumPlan,feature:'银白梯田般的屋顶和弯曲的步道',order:[2,0,1],
    points:[['小庭院',221,160,229,198],['大庭院',471,258,526,281],['步道',374,200,413,240]]},
  {id:'station',short:'武汉站',name:'武汉站',photo:station,plan:stationPlan,feature:'展开的银色屋盖和成排铁轨',order:[2,1,0],
    points:[['正门',360,237,412,326],['主拱',447,154,411,187],['侧翼',681,204,635,201]]}
]
