import {addItemDom} from './items.js'

let showModal = document.getElementById('show-modal'),
    closeModal = document.getElementById('close-modal'),
    modal = document.getElementById('modal'),
    addItem = document.getElementById('add-item'),
    itemUrl = document.getElementById('url')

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