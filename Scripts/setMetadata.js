module.exports = function (data){
    let closure = "---\n"
    function toMetaString(key,value) {
        return `${key}: ${value}\n`
    }
    let res = closure
    for(var key in data){
        res=res+toMetaString(key,data[key])
    }
    res=res+closure
    return res
}