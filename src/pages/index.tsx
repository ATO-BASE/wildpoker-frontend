
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ImageSlider from "@/components/ImageSlider";

const Index = () => {
  // Default poker table images for the homepage slider
  const homepageImages = [
    new URL('../assets/images/slide2/Lucid_Origin_A_highquality_image_of_a_poker_game_with_5_to_8_p_0.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_A_highquality_image_of_a_poker_game_with_5_to_8_p_3.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_a_woman_dealer_with_a_professional_poker_face_and_3.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_I_want_a_depiction_of_a_smart_poker_game_table_wi_0.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_I_want_a_depiction_of_a_smart_poker_game_table_wi_1.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_I_want_a_depiction_of_a_smart_poker_game_table_wi_2.jpg', import.meta.url).href,
    new URL('../assets/images/slide2/Lucid_Origin_I_want_a_depiction_of_a_smart_poker_game_table_wi_3.jpg', import.meta.url).href
  ];

  return (
    <main className="h-full">
      <ImageSlider images={homepageImages} className="w-full h-full" />
     
      
      {/* Floating Content Overlay */}
      <div className="fixed top-1/2 left-8 md:left-16 transform -translate-y-1/2 w-11/12 md:w-[600px] z-[60] aspect-video flex flex-col justify-center items-start text-left shadow-2xl bg-black/50 backdrop-blur-sm rounded-lg p-8 md:p-12 animate-in fade-in slide-in-from-left-4 zoom-in-95 duration-1000 hover:scale-105 transition-all ease-out before:absolute before:inset-0 before:rounded-lg before:bg-gradient-to-r before:from-primary/20 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-500">
      
        <h1 className="text-4xl md:text-[6rem] font-bold text-white leading-tight drop-shadow-2xl animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-300" style={{ fontFamily: 'CoffeetinInitials', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.8), 0 0 20px rgba(0, 0, 0, 0.5)' }}>
          Where Legends
          <br />
          Are Forged
        </h1>
        <p className="mt-4 text-lg text-gray-200 max-w-md text-balance drop-shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-500">
          Join the most thrilling online poker tournaments. Compete against players worldwide, claim victory, and write your own story.
        </p>
        <div className="mt-6 flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-700">
          <Button size="lg" className="text-lg bg-primary hover:bg-primary/90 hover:scale-110 transition-all duration-300 ease-out shadow-lg hover:shadow-primary/25" asChild>
            <Link to="/tournaments">Join a Tournament</Link>
          </Button>
          <Button size="lg" variant="outline" className="text-lg border-white/30 text-white hover:bg-white/10 hover:scale-110 hover:border-white/50 transition-all duration-300 ease-out" asChild>
            <Link to="/learn">Learn More</Link>
          </Button>
        </div>
      </div>
    </main>
  );
};

export default Index;
