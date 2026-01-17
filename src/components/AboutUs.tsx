import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="bg-[#f3f3f3] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        {/* LEFT CONTENT */}
        <div>
          <p className="text-sm tracking-widest text-[#c49b63] uppercase mb-4">
            Candóre Restaurant
          </p>

          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Few Words About Us
          </h2>

          <p className="text-gray-600 leading-relaxed mb-6">
            Restaurant vulputate massa sit amet ravida haretna nuam enim mi
            obortis eset uctus enec accumsan eu justo aliquam sit amet auctor
            orci donec vitae vehicula risus duise nunc sapien.
          </p>

          <p className="text-gray-600 leading-relaxed mb-10">
            Wine porta laoreet ante, luctus maximus ipsum blandit eget. Integer
            mollis enim an metus, eget consequat enim commodo eduis id magna
            arcu duis nec elit praesent convallis et justo nec tristique sapien
            quis.
          </p>

          {/* RESERVATION */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 flex items-center justify-center border border-[#c49b63] rounded-full">
              🍽️
            </div>
            <div>
              <p className="text-xs tracking-widest text-[#c49b63] uppercase">
                Reservation
              </p>
              <p className="text-2xl font-serif">855 100 4444</p>
            </div>
          </div>
        </div>

        {/* CENTER IMAGE */}
        <div className="relative w-full h-125">
          <Image
            src="/slides/about-1.png"
            alt="Dish"
            fill
            className="object-cover rounded-md"
            priority
          />
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full h-125">
          <Image
            src="/slides/about-2.png"
            alt="Chef"
            fill
            className="object-cover rounded-md"
          />
        </div>

      </div>
    </section>
  );
}
