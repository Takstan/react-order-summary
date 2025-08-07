import Card from "./componets/Card/Card";
import patternBgMobile from "./assets/images/pattern-background-mobile.svg";
import patternBgDesktop from "./assets/images/pattern-background-desktop.svg";

function App() {
  return (
    <>
      <main className="min-h-screen bg-blue-100 flex items-center justify-center p-4 w-full">
        <picture>
          <source media="(min-width: 768px)" srcSet={patternBgDesktop} />
          <img
            src={patternBgMobile}
            alt=""
            className="absolute top-0 left-0 w-full h-auto object-cover z-0"
            aria-hidden="true"
          />
        </picture>

        <Card />
      </main>
    </>
  );
}

export default App;
