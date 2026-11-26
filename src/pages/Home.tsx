import React from 'react';
import { Hero } from '../components/Hero';
import { AdsterraBanner } from '../components/AdsterraBanner';
import { PopularTools } from '../components/PopularTools';
import { CategorySection } from '../components/CategorySection';
import { WhyToolora } from '../components/WhyToolora';
import { HowItWorks } from '../components/HowItWorks';
import { PricingPreview } from '../components/PricingPreview';
import { FaqSection } from '../components/FaqSection';
import { FinalCta } from '../components/FinalCta';
import { ToolDefinition } from '../data/toolsRegistry';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Hero 
        onExploreAll={() => navigate('/tools')}
        onExploreAi={() => navigate('/tools/ai')}
      />

      <AdsterraBanner />

      <PopularTools 
        onSelectTool={(tool: ToolDefinition) => navigate(tool.route)}
      />

      <CategorySection 
        onSelectCategory={(category) => navigate(`/tools/${category}`)}
      />

      <WhyToolora />

      <HowItWorks />

      <PricingPreview 
        onSelectPlan={() => navigate('/signup')}
      />

      <FaqSection />

      <FinalCta 
        onExploreAll={() => navigate('/tools')}
      />
    </div>
  );
};
