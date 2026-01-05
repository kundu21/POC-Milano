import ProductList from "@/components/ProductList"
import Image from "next/image"

const Homepage = async ({
  searchParams,
} : {
  searchParams: Promise<{ category: string }>;
}) => {

  const category = (await searchParams).category
  return (
    <div className="">
      <div className="aspect-[3/1] mb-12">
        <Image src="/banner-img.jpg" width={1920} height={800} className="w-full" alt="" />
      </div>
      <ProductList category={category} params="homepage" />
    </div>
  )
}

export default Homepage