import { useState, useEffect, useMemo } from "react"
import { db } from "../data/db"
import type { Guitar, CartItem  } from "../types"

export const useCart = () => {

     function initialCart() : CartItem [] {
        const localStorageCart = localStorage.getItem('cart')
        return localStorageCart? JSON.parse(localStorageCart):[]
      }
      const[data]= useState(db)
      const[cart, setCart]=useState(initialCart)
    
      const MAX_ITEMS = 5
      const MIN_ITEMS = 1
    
      useEffect(()=>{
        localStorage.setItem('cart', JSON.stringify(cart))
      },[cart])
    
      function addToCart(item : Guitar){
    
        const itenExist = cart.findIndex((guitar)=> guitar.id === item.id)
      // console.log(itenExist)
        if(itenExist === -1){
          const newItem : CartItem = {...item, quantity: 1}
          setCart([...cart, newItem])
          //console.log("agregalo")
        }else if(cart[itenExist].quantity < 5){
          const updateCart = [...cart]
          updateCart[itenExist].quantity++
          
          setCart(updateCart)
        }
        
      }
    
      function deleteCart(){
        setCart([])
      }
    
      function deleteproduct(guitar : Guitar['id']){
      
      setCart(prevCart => prevCart.filter(item => item.id !== guitar))
      }
    
      function increaseQuantity(guitar : Guitar['id']){
        const updateCart = cart.map(item=> {
          if(item.id === guitar && item.quantity < MAX_ITEMS){
            return{
              ...item,
              quantity: item.quantity + 1
            }
          }
            return item
        })
      setCart(updateCart)
      }
    
      function decreaseQuantity(guitar : Guitar['id']){
        const updateCart = cart.map(item=> {
          if(item.id === guitar && item.quantity > MIN_ITEMS ){
            return{
              ...item,
              quantity: item.quantity - 1
            }
          }
            return item
        })
      setCart(updateCart)
      }

      const isEmpty = useMemo(() => cart.length === 0, [cart] )
      const cartTotal = useMemo(() =>cart.reduce((total, item) =>total +(item.quantity * item.price), 0), [cart])


    return{
        data,
        cart,
        addToCart,
        deleteCart,
        deleteproduct,
        increaseQuantity,
        decreaseQuantity,
        isEmpty,
        cartTotal
    }
}