import {useState} from "react";
import {Product} from "../ui/Product";

export const MenuPage = () => {
    const categories = {
        dinner: {
            label: "Şam Yeməyi",
            products: [
                {name: "Qril Somon", description: "Limonlu yağ sousu ilə təzə somon", price: "18.50", image: ""},
                {name: "Dana Steyk", description: "Mükəmməl bişirilmiş şirəli ribay", price: "22.90", image: ""},
                {name: "Toyuq Alfredo", description: "Qril toyuq ilə kremli makaron", price: "16.75", image: ""},
                {
                    name: "Tərəvəzli Lazanya",
                    description: "Mövsümi tərəvəzlərlə qatlı makaron",
                    price: "15.20",
                    image: ""
                },
                {name: "Quzu Kotleti", description: "Otlarla marinad edilmiş qril quzu", price: "24.30", image: ""},
                {
                    name: "Karidesli Rizotto",
                    description: "Sarımsaqlı karideslə kremli rizotto",
                    price: "19.80",
                    image: ""
                }
            ]
        },

        lunch: {
            label: "Nahar",
            products: [
                {name: "Toyuqlu Sendviç", description: "Qril toyuq və təzə tərəvəzlər", price: "11.40", image: ""},
                {name: "Sezar Salatı", description: "Parmezan və krutonlu xırtıldayan salat", price: "9.80", image: ""},
                {name: "Dana Burger", description: "Pendirli klassik burger və kartof", price: "12.50", image: ""},
                {
                    name: "Makaron Primavera",
                    description: "Qarışıq tərəvəzlərlə yüngül makaron",
                    price: "10.90",
                    image: ""
                },
                {name: "Pomidor Şorbası", description: "Reyhan ətirli isti pomidor şorbası", price: "7.20", image: ""},
                {
                    name: "Ton Balıqlı Dürüm",
                    description: "Yaşıllıqlı yumşaq ton balıqlı dürüm",
                    price: "9.60",
                    image: ""
                }
            ]
        },

        desserts: {
            label: "Desertlər",
            products: [
                {name: "Şokoladlı Tort", description: "Qanaşlı zəngin şokolad tortu", price: "6.50", image: ""},
                {name: "Çizkeyk", description: "Vanilli kremli klassik çizkeyk", price: "6.80", image: ""},
                {name: "Tiramisu", description: "Qəhvə dadlı italyan deserti qatları", price: "7.10", image: ""},
                {name: "Almalı Piroq", description: "Darçınlı isti almalı piroq", price: "5.90", image: ""},
                {name: "Dondurma", description: "Əlavəli vanilli dondurma", price: "4.75", image: ""},
                {name: "Brauni", description: "Yumşaq içlikli şokoladlı brauni", price: "5.40", image: ""}
            ]
        },

        drinks: {
            label: "İçkilər",
            products: [
                {name: "Kapucino", description: "Süd köpüklü espresso qəhvəsi", price: "3.90", image: ""},
                {
                    name: "Təzə Portağal Şirəsi",
                    description: "Soyuq sıxılmış təzə portağal şirəsi",
                    price: "4.50",
                    image: ""
                },
                {name: "Soyuq Çay", description: "Limon dadlı sərinləşdirici çay", price: "3.20", image: ""},
                {name: "Qazlı Su", description: "Təravətləndirici qazlı mineral su", price: "2.80", image: ""},
                {name: "Moxito", description: "Nanəli və limonlu təravətli içki", price: "5.60", image: ""},
                {name: "İsti Şokolad", description: "Südlü isti şokolad içkisi", price: "4.10", image: ""}
            ]
        }
    } as const;

    const ALL = "All" as const;
    type CategoryKey = keyof typeof categories | typeof ALL;

    const [selectedCategory, setSelectedCategory] = useState<CategoryKey>(ALL)

    return (
        <section>
            <h1 className={"text-header text-secondary font-header text-center my-7"}>Menu</h1>

            <nav className={"flex gap-2.5 overflow-x-scroll mb-7"}>
                {selectedCategory == "All" ?
                    <button onClick={() => setSelectedCategory("All")}
                            className={"text-normal bg-secondary py-2 px-5 rounded-full text-white text-nowrap"}>
                        Hamısı
                    </button>
                    :
                    <button onClick={() => setSelectedCategory("All")}
                            className={"bg-back/10 text-normal text-secondary py-2 px-5 rounded-full font-normal text-nowrap"}>
                        Hamısı
                    </button>
                }
                {(Object.keys(categories) as Array<keyof typeof categories>).map(category =>
                    selectedCategory == category ?
                        <button key={category} onClick={() => setSelectedCategory(category)}
                                className={"text-normal bg-secondary py-2 px-5 rounded-full text-white text-nowrap"}>
                            {categories[category].label}
                        </button>
                        :
                        <button key={category} onClick={() => setSelectedCategory(category)}
                                className={"bg-back/10 text-normal text-secondary py-2 px-5 rounded-full font-normal text-nowrap"}>
                            {categories[category].label}
                        </button>
                )}
            </nav>

            {/* Cards */}
            <div>
                {selectedCategory == ALL
                    ? Object.entries(categories).flatMap(([, {products}]) => products.map(product => (
                        <Product product={product} />
                    )))
                    : categories[selectedCategory].products.map(product => (
                        <Product product={product} />
                    ))
                }
            </div>
        </section>
    )
}