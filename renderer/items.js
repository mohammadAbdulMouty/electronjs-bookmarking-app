let items = document.getElementById('items')
let storage =JSON.parse(localStorage.getItem('readit-item')) || []

export function save(){
    localStorage.setItem('readit-item',JSON.stringify(storage))
}

export function select(e){
     document.getElementsByClassName('read-item selected')[0].classList.remove('selected')

    e.currentTarget.classList.add('selected')
}
export function addItemDom(item,isNew=false){
    console.warn(item)
    let itemNode = document.createElement('div')
    itemNode.setAttribute('class','read-item')
    itemNode.setAttribute('data-url',item.url)
    itemNode.innerHTML = `<img src="${item.screenshot}"><h2>${item.title}</h2>`
    itemNode.addEventListener('click',select)
    itemNode.addEventListener('dblclick',open)
    if(document.getElementsByClassName('read-item').length === 0){
        itemNode.classList.add('selected')
    }
    items.appendChild(itemNode)
    if(isNew){
    storage.push(item)
    save()
    }

}
export function changeSelection(direction){
    let currentItem =  document.getElementsByClassName('read-item selected')[0];
    if(direction == 'ArrowUp' && currentItem.previousElementSibling){
        currentItem.classList.remove('selected')
        currentItem.previousElementSibling.classList.add('selected')
    }else if(direction == 'ArrowDown' && currentItem.nextElementSibling){
            currentItem.classList.remove('selected')
            currentItem.nextElementSibling.classList.add('selected')
    }
}

export function open(){
   
    if(!storage.length)return

    let selectItem = document.getElementsByClassName('read-item selected')[0]

    let url = selectItem.dataset.url
    console.log(url);
    

}
storage.forEach(item => {
    addItemDom(item)
});