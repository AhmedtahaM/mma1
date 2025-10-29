// image imports — update filenames if yours differ
import nxtImg1 from '../assets/imgs2/nxt-1.jpg';
import nxtImg2 from '../assets/imgs2/nxt-2.jpg';
import scratchImg1 from '../assets/imgs2/scratch-1.jpg';
import scratchImg2 from '../assets/imgs2/scratch-2.jpg';
import ev3Img1 from '../assets/imgs2/ev3-1.jpg';
import ev3Img2 from '../assets/imgs2/ev3-2.jpg';

const courses = [
  {
    id: 'nxt-lego',
    title: 'NXT Lego',
    descFull:
      'Introductory robotics using LEGO Mindstorms NXT. Learn assembly, basic sensors, and block-based programming to build moving robots and solve challenges. Hands-on labs, weekly challenges and final project.',
    images: [nxtImg1, nxtImg2],
    duration: '3 months',
  },
  {
    id: 'scratch',
    title: 'SCRATCH',
    descFull:
      'Creative coding for beginners with Scratch. Build interactive stories, animations and games while learning programming concepts like loops, events and variables. Project-based with guided exercises.',
    images: [scratchImg1, scratchImg2],
    duration: '3 months',
  },
  {
    id: 'ev3-mindstorms',
    title: 'EV3 Mindstorms',
    descFull:
      'Advanced robotics with LEGO Mindstorms EV3. Program motors and sensors, implement control logic, and complete real-world robotics challenges. Includes algorithmic lessons and team competitions.',
    images: [ev3Img1, ev3Img2],
    duration: '3 months',
  },
];

export default courses;