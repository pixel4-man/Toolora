import React from 'react';
import { Hero } from '../components/Hero';
import { PopularTools } from '../components/PopularTools';
import { CategorySection } from '../components/CategorySection';
import { WhyToolora } from '../components/WhyToolora';
import { HowItWorks } from '../components/HowItWorks';
import { PricingPreview } from '../components/PricingPreview';
import { FaqSection } from '../components/FaqSection';
import { FinalCta } from '../components/FinalCta';
import { AdsterraBanner } from '../components/AdsterraBanner';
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

      {/* Mobile 320x50 Banner */}
      <div className="block sm:hidden my-2">
        <AdsterraBanner unit="320x50" />
      </div>

      <PopularTools 
        onSelectTool={(tool: ToolDefinition) => navigate(tool.route)}
      />

      {/* Content 300x250 Banner */}
      <div className="flex justify-center my-6 px-4">
        <AdsterraBanner unit="300x250" />
      </div>

      <CategorySection 
        onSelectCategory={(category) => navigate(`/tools/${category}`)}
      />

      <WhyToolora />

      {/* Script/Container Ad Unit */}
      <div className="flex justify-center my-6 px-4">
        <AdsterraBanner unit="container" />
      </div>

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
