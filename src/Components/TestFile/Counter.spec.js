import { render,fireEvent, screen} from '@testing-library/react'
import Counter from '../Counter'

test('increment Counter' , () =>{
    //render component in the virtual DOM
    render(<Counter />)

    //select elements to interact
    const counter = screen.getByTestId('counter')
    const increment = screen.getByTestId('increment')
    const decrement = screen.getByTestId('decrement')

    //interact with element 
    fireEvent.click(increment)

    expect(counter).toHaveTextContent('2')
})  