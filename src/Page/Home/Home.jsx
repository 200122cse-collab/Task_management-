import React from 'react'
import Features from './Features/Features'
import Hero from './Hero/Hero'
import Welcome from './Welcome/Welcome'
function Home() {
    return (
        <div>
            <Welcome />
            <Features />
            <Hero />
        </div>
    )
}
export default Home