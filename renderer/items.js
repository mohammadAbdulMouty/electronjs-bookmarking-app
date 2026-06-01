let items = document.getElementById('items')
let storage =JSON.parse(localStorage.getItem('readit-item')) || []

export function save(){
    localStorage.setItem('readit-item',JSON.stringify(storage))
}
export function addItemDom(item,isNew=false){
    console.warn(item)
    let itemNode = document.createElement('div')
    itemNode.setAttribute('class','read-item')
    itemNode.innerHTML = `<img src="${item.screenshot}"><h2>${item.title}</h2>`
    items.appendChild(itemNode)
    if(isNew){
    storage.push(item)
    save()
    }

}

storage.forEach(item => {
    addItemDom(item)
});