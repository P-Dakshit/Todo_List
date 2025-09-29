import React, { useState, useEffect, useRef } from 'react'

function TodoForm(props) {
    const [Input, setInput] = useState(props.edit ? props.edit.value : '');

    const InputRef = useRef(null)

    useEffect(() => {
        InputRef.current.focus()
    })

    const HandleChange = (e) => {
        setInput(e.target.value)
    }

    const HandleSubmit = (e) => {
        e.preventDefault()

        props.onSubmit({
            id: Math.floor(Math.random() * 10000),
            text: Input
        })

        setInput('');
    };

    return (
        <form className='Todo_form' onSubmit={HandleSubmit}>
            {props.edit ? 
            (<><input type="text" name='text' className='Todo_input edit' placeholder='Update the Todo' value={Input} onChange={HandleChange} ref={InputRef} />
            <button className='Todo_button edit'>Update</button></>) : 
            (<><input type="text" name='text' className='Todo_input' placeholder='Enter the Todo' value={Input} onChange={HandleChange} ref={InputRef} />
            <button className='Todo_button'>Add Todo</button></>)}

        </form>
    )
}

export default TodoForm