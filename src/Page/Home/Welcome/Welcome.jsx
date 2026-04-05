import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
// import images
import slide1 from "../../../assets/welcome/Task1.jpeg";
import slide2 from "../../../assets/welcome/Task2.jpeg";
import slide3 from "../../../assets/welcome/Task3.jpeg";
import slide4 from "../../../assets/welcome/Task4.jpeg";

import slide5 from '../../../assets/welcome/Task5.jpeg';
function WelcomeSection() {
    const images = [slide1, slide2, slide3, slide4, slide5];
    return (
        <section className="relative w-full">
            <Carousel
                autoPlay
                infiniteLoop
                interval={3000}
                showThumbs={false}
                stopOnHover={false}
                showStatus={false}
                showIndicators={true}
            >
                {images.map((img, index) => (
                    <div key={index} className="relative h-[85vh] w-full">

                        {/* Image */}
                        <img
                            src={img}
                            alt="Task Manager"
                            className="h-[85vh] w-full object-cover"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-4">

                            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                                Task Management System
                            </h1>

                            <p className="text-lg md:text-xl text-gray-200 max-w-xl">
                                Organize your tasks, manage your time, and boost productivity
                                with a simple and powerful system.
                            </p>

                        </div>
                    </div>
                ))}
            </Carousel>
        </section>
    );
}

export default WelcomeSection;