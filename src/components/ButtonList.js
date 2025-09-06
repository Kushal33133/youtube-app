import React from 'react'
import Button from './Button'


const list = ["ALL","Gaming","Songs","Live","Cricket","cooking","Cricket"];

const ButtonList = () => {
  return (
    <div className='flex'>
        {list.map((item,index)=> (<Button key={index} name={item}/>))}
        {/* <Button name="ALL"/>
        <Button name="Gaming"/>
        <Button name="Songs"/>
        <Button name="Live"/>
        <Button name="Cricket"/>
        <Button name="cooking"/>
        <Button name="Cricket"/>
        <Button name="Cricket"/>
        <Button name="Cricket"/>
        <Button name="Cricket"/> */}
    </div>
  )
}

export default ButtonList