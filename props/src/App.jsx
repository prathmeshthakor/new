import React from 'react'
import Greeting from './Greeting'

const App = () => {
    return (
        <div>
            <Greeting studentname="Don" age="14" class="10" />
            <Greeting studentname="Popeye" age="16" class="12" />
            <Greeting studentname="oggy" age="10" class="5" />
            <Greeting studentname="Jack" age="11" class="6" />

        </div>
    )
}

export default App
