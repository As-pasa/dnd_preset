<%*
const allowed = ["ABSTR","ITM","LOC","NPC","QST","SETTING", "FRC","LRE","ABSTR"]

function filterFile(file){
 let parent = file.parent
 if(parent===null){
  return false
 }
 else if(!allowed.includes(parent.name)){
  return false
 }
 else{
  return true
 }
}

const files = await tp.app.vault.getFiles()
const filteredFiles = files.filter(filterFile)
console.log(filteredFiles)
function getFileName(file){
let ddd = `${file.basename}` 
return ddd
}
let firstPrompt = await tp.system.suggester(text_items=getFileName, items=filteredFiles, placeholder = "blablabla")
let secondPrompt = await tp.system.prompt("link alias")
tR = `[[${firstPrompt.basename}|${secondPrompt}]]`%>
