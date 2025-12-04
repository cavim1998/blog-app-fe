'use client'

import Image from "next/image"
import { CardProps, MonthsTypes } from "@/types/CardBlogs"

const CardBlogs = (props: CardProps) => {
  const setDate = () => {
    const date = new Date(props.createdDate)
    const years = date.getFullYear()
    const month = date.getMonth() + 1
    const day = date.getDate()

    const listMonths: MonthsTypes = {
      1: 'Januari',
      2: 'Februari',
      3: 'Maret',
      4: 'April',
      5: 'Mei',
      6: 'Juni',
      7: 'Juli',
      8: 'Agustus',
      9: 'September',
      10: 'Oktober',
      11: 'November',
      12: 'Desember'
    }

    return `${listMonths[month]} ${day}, ${years}`
  }

  return (
    <div className="border rounded-md p-4 space-y-4 max-w-[400px]">
      <Image
        src={props.image && props.image !== '.' ? props.image : 'https://picsum.photos/360/240'}
        alt="Post Thumbnail"
        width={360}
        height={240}
        className="rounded-lg object-cover w-[360px] h-[240px]"
      />
      <div>
        <div className="rounded-sm px-2.5 py-1 bg-violet-100 w-fit text-violet-600">
          {props.category}
        </div>
        <h3 className="font-semibold mt-4 text-2xl">{props.title}</h3>
        <p className="mt-1">{props.description}</p>
        <div className="mt-5 flex items-center gap-5">
          <p className="text-gray-500">{props.author}</p>
          <p className="text-gray-500">{setDate()}</p>
        </div>
      </div>
    </div>
  )
}

export default CardBlogs