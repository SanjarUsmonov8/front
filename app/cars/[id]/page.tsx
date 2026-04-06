import { CarouselDemo } from "@/app/components/CarouselDemo";
import Navbar from "@/app/components/Navbar";
import { Button } from "@/components/ui/button";

// Ma'lumotlarni yuklab olish funksiyasi
async function getData(id) {
  // Dinamik URL uchun backtick (`) ishlatilishi shart
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}/`, {
    cache: "no-store", // Har doim yangi ma'lumot olish uchun
  });

  if (!res.ok) {
    // Agar ma'lumot topilmasa yoki serverda xato bo'lsa
    return null;
  }

  return res.json();
}

export default async function Page({ params }) {
  // Next.js 15+ versiyalarida params await qilinishi shart
  const { id } = await params;
  const data = await getData(id);

  if (!data) {
    return <div>Mahsulot topilmadi yoki xatolik yuz berdi.</div>;
  }

  return (
    <div className="px-42">
      <Navbar/>
      <h1 className="text-4xl font-bold mt-24">{data.title}</h1>
      <div className="flex">
        <CarouselDemo/>
        <div className="p-12">
            <h1 className="text-4xl font-black text-gray-500">{data.id}, 000$ </h1>
            <p className="pt-4 text-xl font-semibold">{data.body}</p>
            <Button className="p-6 mt-18">Buy Now</Button>
        </div>
      </div>
    </div>
  );
}