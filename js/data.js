const defaultProducts = [
    {
        id: 1,
        name: "بذور طماطم شيري عضوية",
        description: "بذور عالية الجودة سريعة النمو مناسبة للزراعة في الشرفات. خالية تماماً من التعديل الوراثي.",
        price: 150,
        category: "seeds",
        image: "https://cdn.salla.sa/xAggK/qupKKNles95FdSHqgZoGzBAyb5ThqsS0apCLbleW.png" // Premium Tomato
    },
    {
        id: 2,
        name: "مجموعة بذور أعشاب عطرية",
        description: "تحتوي على بذور النعناع، الريحان، والزعتر البري. ممتازة لإضافة نكهة طازجة لطعامك.",
        price: 200,
        category: "seeds",
        image: "https://images.pexels.com/photos/4503269/pexels-photo-4503269.jpeg?auto=compress&cs=tinysrgb&w=500" // Fresh Herbs
    },
    {
        id: 3,
        name: "طقم أدوات زراعة ذهبي فاخر",
        description: "يتكون من مجرفة ومشط تربة ومقص تقليم. مصنوع من الفولاذ المقاوم للصدأ بتصميم مريح وأنيق.",
        price: 450,
        category: "tools",
        image: "https://images.pexels.com/photos/13019020/pexels-photo-13019020.jpeg?auto=compress&cs=tinysrgb&w=500" // Gardening tools
    },
    {
        id: 4,
        name: "مقص تقليم احترافي حاد",
        description: "مقص ذو شفرات حادة جداً لتقليم الأغصان بدقة وضمان صحة ومظهر نباتاتك.",
        price: 350,
        category: "tools",
        image: "https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg?auto=compress&cs=tinysrgb&w=500" // Tools / planting
    },
    {
        id: 5,
        name: "نظام ري بالتنقيط الذكي",
        description: "نظام ري أوتوماتيكي يمكن برمجته ليقوم بري نباتاتك يومياً بفعالية وتوفير للمياه، مثالي للسفر.",
        price: 1200,
        category: "irrigation",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXpNLYmBSBOQQvOSjDyTOm99dF-50Buim-dg&s" // Watering
    },
    {
        id: 6,
        name: "بخاخ مياه نحاسي أنيق",
        description: "مرش مياه سعة 1 لتر بتصميم عصري من النحاس الفاخر، يضيف لمسة ديكور لمنزلك كقطعة فنية.",
        price: 250,
        category: "irrigation",
        image: "https://images.pexels.com/photos/4503268/pexels-photo-4503268.jpeg?auto=compress&cs=tinysrgb&w=500" // Spray
    },
    {
        id: 7,
        name: "سماد عضوي مغذي 100٪",
        description: "مغذي سائل طبيعي للنباتات الداخلية، يعزز النمو السريع ويمنحك أوراقاً خضراء نضرة لامعة.",
        price: 180,
        category: "fertilizers",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXFqNV8p85E2rvQeSj5WXeVpmWnOAvNwk9dA&s" // Soil/Fertilizer
    },
    {
        id: 8,
        name: "تربة زراعية جاهزة بيتموس",
        description: "خليط بيتموس وبيرلايت معقم خالي من الآفات لضمان أفضل بيئة لجذور قوية وحماية، سعة 15 لتر.",
        price: 120,
        category: "fertilizers",
        image: "https://images.pexels.com/photos/5980153/pexels-photo-5980153.jpeg?auto=compress&cs=tinysrgb&w=500" // Soil Mix
    }
];

// Always Reset to default for testing to show the new images!
// I'll overwrite localStorage greenhub_products if they don't have exactly 8 items (meaning old test data).
let products = JSON.parse(localStorage.getItem('greenhub_products'));
if (!products || products.length <= 8) {
    products = defaultProducts;
    localStorage.setItem('greenhub_products', JSON.stringify(products));
}
