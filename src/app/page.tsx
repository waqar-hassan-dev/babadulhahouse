import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#EEAF07] md:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.5),rgba(0,0,0,0.5)),url('/bg-img.webp')] font-sans">
      <main className="flex min-h-screen w-full max-w-4/5 md:max-w-2/3 flex-col items-center justify-start py-8 px-8 md:px-16 bg-white">
        <Image
          src="/logo-new.jpeg"
          alt="bat maker sports"
          width={240}
          height={240}
          priority
        />
        {/* <Image
          src="/website-under-construction.png"
          alt="Website is under construction"
          width={240}
          height={240}
          priority
        /> */}
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-3xl font-bold underline tracking-tight text-[#03371A]">
            The website is under construction
          </h1>
          <h2 className="text-2xl font-semibold tracking-tight text-[#EEAF07]">
            About us
          </h2>
          <p className="text-lg leading-8 text-[#03371A]">
            Baba Dulha House is a premier men's wedding wear boutique located in
            Yousaf Shopping Mall, Lahai Bazar, Sialkot. The shop specializes in
            premium custom tailoring for grooms, bridging the gap between modern
            trends and rich cultural heritage. Their collection features
            intricately embroidered sherwanis, sleek prince coats, elegant
            waistcoats, classic three-piece suits, and traditional shalwar
            kameez. Known for meticulous craftsmanship, their master tailors use
            premium fabrics and detailed hand-embroidery to ensure a flawless
            fit. For grooms in Sialkot seeking a sophisticated look for their
            special day, Baba Dulha House stands as a highly dependable fashion
            destination.
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 mt-8 text-base font-medium">
          <a
            // className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0864F9]
            className="flex w-auto h-12 items-center justify-center gap-2 rounded-full text-white bg-[#03371A] px-5 transition-colors hover:bg-[#EEAF07]"
            href="http://wa.me/923453314455"
          >
            Let's Connect on WhatsApp
          </a>
          <a
            className="flex justify-center text-[#03371A]"
            href="tel:+923453314455"
          >
            <strong>Call:&nbsp;</strong>
            <span className="text-[#03371A] hover:text-[#EEAF07] underline italic">
              +92 345 331 4455
            </span>
          </a>
          <a
            className="flex justify-center text-[#03371A]"
            href="https://maps.app.goo.gl/jLwT1zu5vuhJ53AQ8"
          >
            <strong>Address:&nbsp;</strong>
            <span className="text-[#03371A] hover:text-[#EEAF07] italic max-w-3/4">
              1st Floor, Yousaf Shopping Mall,Lhai Bazaar, Sialkot, 51310
              Pakistan
            </span>
          </a>
        </div>
      </main>
    </div>
  );
}
