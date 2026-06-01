import {addItemDom, changeSelection} from './items.js'

let showModal = document.getElementById('show-modal'),
    closeModal = document.getElementById('close-modal'),
    modal = document.getElementById('modal'),
    addItem = document.getElementById('add-item'),
    itemUrl = document.getElementById('url'),
    search = document.getElementById('search')


    
search.addEventListener('keyup',e=>{
    //loop items 
    Array.from(document.getElementsByClassName('read-item')).forEach(item=>{
        let hasMatch = item.innerText.toLowerCase().includes(search.value)
        item.style.display = hasMatch?'flex':'none'
    })
})
// Disable & Enable modal buttons
const toggleModalButtons = ()=>{
    if(addItem.disabled == true){
        addItem.style.opacity = 1
        addItem.disabled = false
        addItem.innerText = 'Add Item'
        closeModal.style.display = 'inline'
    }else{
        addItem.style.opacity = 0.5
        addItem.disabled = true
        addItem.innerText = 'Adding...'
        closeModal.style.display = 'none'
    }
}
showModal.addEventListener('click',e=>{
    modal.style.display = 'flex'
})

closeModal.addEventListener('click',e=>{
    modal.style.display = 'none'
})


addItem.addEventListener('click',e=>{
   if(itemUrl.value){
    window.electronAPI.sendNewItem(itemUrl.value)
    toggleModalButtons()
   }
})

itemUrl.addEventListener('keyup',e=>{
    if(e.key == 'Enter') addItem.click()
})


window.electronAPI.newItemSuccess((e,newItem)=>{
    console.log(newItem)
    console.log(e)
    addItemDom(newItem,true)
    toggleModalButtons()
    modal.style.display = 'none'
    itemUrl.value = ''
})


document.addEventListener('keydown',e=>{
    if(e.key == 'ArrowUp' || e.key == 'ArrowDown'){
        changeSelection(e.key)
    }
})