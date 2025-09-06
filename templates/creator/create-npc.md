<%* 
let id = await tp.system.prompt("id?")
let title = await tp.system.prompt("title?")
let tags1 = await tp.system.prompt("tags?")
let sex = await tp.system.suggester((data)=> data, ["Мужской","Женский"], placeholder="Мужской")
let date = tp.date.now("DD-MM-YYYY")
let metadata = tp.user.setMetadata({
 "id":id,
 "title":title,
 "date":date,
 "sex": sex
})
let header = `# ${title}\n`
let tags = "#npc "+ tags1
let path = `NPC/NPC-${date}-${id}`
await tp.file.create_new(metadata+header+tags,path )
let accept = "Вставить ссылку"
let decline = "Не вставлять"
let add_link = await tp.system.suggester((t)=>t, [accept, decline])
let r = ""
if(add_link===accept){
	r = `[[${path}|${title}]]`
}
%>
<% r %>
