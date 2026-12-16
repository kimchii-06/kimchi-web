<script lang="ts">
    import { Mail } from '@lucide/svelte';
    import { PhoneCall } from '@lucide/svelte';
    import { X } from '@lucide/svelte';
    import { Printer } from '@lucide/svelte';
    let print = false;
    function handlePrint() {
        window.print();
    }
</script>
<div class=" bg-mauve-800">
    <div class="bg-mauve-400 border-2 border-mauve-300 h-10 flex items-center justify-center">
        <a href="/main">
            <button class="bg-mauve-300 cursor-pointer border-2 border-mauve-500 rounded-md p-1 w-20 text-mauve-600 font-bold focus:bg-mauve-400 focus:border-mauve-300 focus:text-mauve-300 hover:bg-mauve-400 hover:border-mauve-600">
                back
            </button>
        </a>
        <img class="h-10 w-30" src="src/lib/assets/testani.gif" alt="idk"/>
        <h1 class="mx-4 text-xl text-mauve-900 font-bold font-mono">Kimmy's Resume</h1>
        <img class="h-10 w-30" src="src/lib/assets/testani.gif" alt="idk"/>
        <button onclick={handlePrint}><Printer/></button>
    </div>
    <div class="flex flex-wrap my-4 mx-4">
        <div class="h-44 w-40 flex-col border-2 border-pink-300 mx-8 my-2">
            <div class="bg-pink-400 h-6 w-full flex justify-between items-center">
                <h1 class="font-mono text-pink-900 mx-2">me.png</h1>
                <X class="text-pink-900"/>
            </div>
            <img src="src/lib/assets/car1.png" class="w-full" alt="me">
        </div>
        <div class="ml-8">
            <div class="bg-pink-200 h-44 w-222 border-2 my-2 border-pink-300">
            <div class="bg-pink-500 h-6 w-full flex justify-between">
                <h1 class="font-mono text-pink-900 mx-2">projects.txt</h1>
                <X class="text-pink-900"/>
            </div>
            
            </div>
        
        </div>
    </div>
    <div class="flex flex-wrap justify-center mx-4">
        <div class="bg-pink-100 mx-4 h-100 w-100 border-2 border-pink-300">
            <div class="bg-pink-500 h-6 w-full flex justify-between">
                <h1 class="font-mono text-pink-900 mx-2">little-overview.txt</h1>
                <X class="text-pink-900"/>
            </div>
            <p class="p-2 h-90 text-pink-700 font-mono items-center flex">
                Hello! My name Kimberly Robbins. I'm a computer science student fascinated by programming,
            and I love to add a splash of creativity to my work. My favorite thing to do when it comes to
            coding is make it feel fun and enjoyable. A lot of sites I see today are pretty plain, I would love
            to bring back MySpace aesthetic sites. I am also into game development! I have some experience
            with mainly Unity, and I've done both coding and art design for a game I worked on in college.
            Small fun fact as I'm sure you can see, my favorite color is pink. :)</p>
        </div>
        <div class="bg-pink-100 mx-4 my-8 h-110 w-160 border-2 border-pink-300">
            <div class="bg-pink-400 h-6 w-full flex justify-between">
                <h1 class="font-mono text-pink-900 mx-2">education-and-experience.txt</h1>
                <X class="text-pink-900"/>
            </div>
            <div class="p-2">
                <p class="text-pink-700 text-lg font-mono items-center flex">
                    <b><u>EDUCATION</u></b>
                </p>
                <p class="text-pink-700 font-mono items-center">
                    <b>Crafton Hills College (Jun 2024-Dec 2025):</b> I went here for community college and learned C++, took an ethical hacking course, learned HTML and web dev for the first time,
                    and also took art courses.
                </p>
                <p class="text-pink-700 font-mono items-center">
                    <b>California State University San Bernardino (Jan 2026-May 2027):</b> I'm a current student here finishing up my degree in Computer Science, graduating Spring 2027. So far I have focused on web dev, game dev, and AI here.
                </p>
                <p class="text-pink-700 text-lg font-mono items-center flex">
                    <b><u>EXPERIENCE</u></b>
                </p>
                <p class="text-pink-700 font-mono items-center">
                    <b>San Bernardino County Sheriff's Department (Sep 2026-Now):</b> I've been working here for over a year,
                    I got experience with IT Service Desk and helping troubleshoot tech issues both on hardware and software. I then spent most of my time focusing
                    on application development where I got experience with WordPress and site management, and developing websites to help automate high-effort tasks. I am
                    also learning to develop an AI chatbot to help our employees within SBCSD context.
                </p>
            </div>
        </div>
    </div>
    
</div>  