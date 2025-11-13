import React, { use } from 'react';
import { AuthContext } from '../../context/AuthContext/AuthContext';
import Slider from '../Slider/Slider';
import SkillCard from '../SkillCard/SkillCard';
import AwardMarquee from '../AwardMarquee/AwardMarquee';
import HowItWorks from '../HowItWorks/HowItWorks';
import Providers from '../Providers/Providers';

const Home = () => {

    return (
        <div>
            <Slider></Slider>
            <SkillCard></SkillCard>
            <Providers></Providers>
            <HowItWorks></HowItWorks>
            <AwardMarquee></AwardMarquee>
        </div>
    );
};

export default Home;