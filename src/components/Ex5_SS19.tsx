import React, {useState} from 'react'

export default function Ex5_SS17() {
    const [random, setRandom] = useState('');
    const quote = [
        "Học, học nữa, học mãi",
        "Thất bại là mẹ thành công",
        "Không có gì là không thể",
        "Kiến tha lâu cũng đầy tổ",
        "Muốn đi nhanh thì hãy đi một mình, muốn đi xa thì hãy đi cùng nhau",
    ];
    const handleClick = () => {
        const index = Math.floor(Math.random() * quote.length) 
        setRandom(quote[index])
    }
  return (
    <>
     <h2>Câu nói truyền cảm hứng hôm nay:</h2>
     <p>{random}</p>
     <button onClick={handleClick}>Lấy câu nói mới</button>
    </>
  )
}
