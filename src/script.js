import {calcularMedia, definirStatus} from './opc.js'
import {preencherTabela} from  './preencher.js'
import { atualizarTabela, realcarStatus } from './atualizarTabela.js'

let trs = document.querySelectorAll('tbody tr')
let input = document.querySelector('.entrada')

// Preencher Tabela
trs = await preencherTabela(trs)
trs = atualizarTabela(trs, calcularMedia, definirStatus)
trs = realcarStatus(trs)








/*
for (let index = 0; index < trs.length; index++) {
    let filho = trs[index].children
    
    let nota1 = parseFloat(filho[1].textContent)
    let nota2 = parseFloat( filho[2].textContent)
    let nota3 = parseFloat(filho[3].textContent)
    
    let tdStatus = filho[5]
    
    let media = calcularMedia(nota1, nota2, nota3)
    let tdMedia = filho[4]
    tdMedia.textContent = media.toFixed(2)
    let status = definirStatus(media, tdStatus)
}
*/


