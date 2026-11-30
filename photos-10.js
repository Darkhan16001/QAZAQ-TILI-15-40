"use strict";

(function () {
    const PHOTO_DATA = {"27":[],"3":[{"file":"assets/gallery-01.jpg","source":"https://commons.wikimedia.org/wiki/File:United_States_Strategic_Petroleum_Reserve_042.jpg"},{"file":"assets/gallery-02.jpg","source":"https://commons.wikimedia.org/wiki/File:United_States_Strategic_Petroleum_Reserve_047.jpg"},{"file":"assets/gallery-03.jpg","source":"https://commons.wikimedia.org/wiki/File:United_States_Strategic_Petroleum_Reserve_046.jpg"},{"file":"assets/gallery-04.jpg","source":"https://commons.wikimedia.org/wiki/File:Pico_Canyon_Oil_Field_Well_No._4,_Chevron.jpg"},{"file":"assets/gallery-05.jpg","source":"https://commons.wikimedia.org/wiki/File:Pico_Canyon_Oil_Field_Well_No._4,_Drill_Parts.jpg"}],"21":[],"18":[],"16":[{"file":"assets/gallery-01.jpg","source":"https://commons.wikimedia.org/wiki/File:One_form_of_exercise_social_distancing_Tottenham_style_Covid-19_pandemic_7.jpg"},{"file":"assets/gallery-02.jpg","source":"https://commons.wikimedia.org/wiki/File:Social_distancing_Tottenham_style_for_Coronavirus_Covid-19_pandemic_2.jpg"},{"file":"assets/gallery-03.jpg","source":"https://commons.wikimedia.org/wiki/File:One_form_of_exercise_social_distancing_Tottenham_style_Covid-19_pandemic_6.jpg"},{"file":"assets/gallery-04.jpg","source":"https://commons.wikimedia.org/wiki/File:Covid-19_social_distancing_Lordship_Recreation_Ground_lake_Tottenham,_London,_England_1.jpg"},{"file":"assets/gallery-05.jpg","source":"https://commons.wikimedia.org/wiki/File:Covid-19_social_distancing_Lordship_Recreation_Ground_lake_Tottenham,_London,_England_2.jpg"},{"file":"assets/gallery-06.jpg","source":"https://commons.wikimedia.org/wiki/File:One_form_of_exercise_social_distancing_Tottenham_style_Covid-19_pandemic_11.jpg"},{"file":"assets/gallery-07.jpg","source":"https://commons.wikimedia.org/wiki/File:One_form_of_exercise_social_distancing_Tottenham_style_Covid-19_pandemic_12.jpg"},{"file":"assets/gallery-08.jpg","source":"https://commons.wikimedia.org/wiki/File:One_form_of_exercise_social_distancing_Tottenham_style_Covid-19_pandemic_13.jpg"},{"file":"assets/gallery-09.jpg","source":"https://commons.wikimedia.org/wiki/File:Covid-19_pandemic_ripped_off_notice_Tottenham,_London.jpg"},{"file":"assets/gallery-10.jpg","source":"https://commons.wikimedia.org/wiki/File:Ornamental_Garden_Downhills_Park_empty_Ornamental_Garden_Tottenham_London_1.jpg"}],"10":[],"2":[],"22":[],"8":[{"file":"assets/gallery-01.jpg","source":"https://commons.wikimedia.org/wiki/File:Maersk_Line_containers_in_late_1960s_(7312784586).jpg"},{"file":"assets/gallery-02.jpg","source":"https://commons.wikimedia.org/wiki/File:The_Union_Minister_for_Shipping,_Shri_G.K._Vasan_addressing_at_the_commissioning_of_International_Container_Trans-shipment_Terminal,_at_Vallarpadam,_in_Kochi,_Kerala_on_February_11,_2011.jpg"},{"file":"assets/gallery-03.jpg","source":"https://commons.wikimedia.org/wiki/File:Manmohan_Singh_being_presented_a_memento_by_the_Union_Minister_for_Shipping,_Shri_G.K._Vasan_at_the_commissioning_of_International_Container_Trans-shipment_Terminal,_at_Vallarpadam,_in_Kochi,_Kerala_on_February_11,_2011.jpg"},{"file":"assets/gallery-04.jpg","source":"https://commons.wikimedia.org/wiki/File:A_stolen_Toyota_Highlander_inside_shipping_containers_with_household_goods.jpg"}],"17":[],"11":[{"file":"assets/gallery-01.jpg","source":"https://commons.wikimedia.org/wiki/File:Lake_Uru_Uru_threatened_by_pollution_and_climate_change,_Bolivia.jpg"}],"1":[],"9":[{"file":"assets/gallery-01.jpg","source":"https://commons.wikimedia.org/wiki/File:Variante_Boa_Vista-Guaian%C3%A3_01-12-2012_07-06-19_(8233680583).jpg"},{"file":"assets/gallery-02.jpg","source":"https://commons.wikimedia.org/wiki/File:Variante_Boa_Vista-Guaian%C3%A3_01-12-2012_07-03-39_(8233680211).jpg"},{"file":"assets/gallery-03.jpg","source":"https://commons.wikimedia.org/wiki/File:Variante_Boa_Vista-Guaian%C3%A3_01-12-2012_07-06-33_(8234744792).jpg"},{"file":"assets/gallery-04.jpg","source":"https://commons.wikimedia.org/wiki/File:28.06.15_K%C3%B6ln_S%C3%BCd_2822_(20082635956).jpg"},{"file":"assets/gallery-05.jpg","source":"https://commons.wikimedia.org/wiki/File:66034_Dollands_Moor_to_Ditton_6M14_recycled_aluminium_from_Neuss,_Nievenheim,_Germany_(16785781871).jpg"},{"file":"assets/gallery-06.jpg","source":"https://commons.wikimedia.org/wiki/File:66034_Dollands_Moor_to_Ditton_6M14_recycled_aluminium_from_Neuss,_Nievenheim,_Germany_(16786915395).jpg"},{"file":"assets/gallery-07.jpg","source":"https://commons.wikimedia.org/wiki/File:66034_Dollands_Moor_to_Ditton_6M14_recycled_aluminium_from_Neuss,_Nievenheim,_Germany_(16166969773).jpg"},{"file":"assets/gallery-08.jpg","source":"https://commons.wikimedia.org/wiki/File:24th_September_2018_Forrestfield_Railway_yard.jpg"},{"file":"assets/gallery-09.jpg","source":"https://commons.wikimedia.org/wiki/File:Een_soldaat_van_de_Amerikaanse_luchtmacht_bereidt_zich_voor_om_de_JP-8_brandstof_te_controleren_boven_op_de_ketel_van_Taki_1000-917_in_de_vliegbasis_Yokota,_-19_april_2017.jpg"},{"file":"assets/gallery-10.jpg","source":"https://commons.wikimedia.org/wiki/File:Meerbusch_RBH_145_030-040_(51029871491).jpg"}],"24":[],"14":[{"file":"assets/gallery-01.jpg","source":"https://commons.wikimedia.org/wiki/File:%D0%AD%D1%84%D1%84%D0%B5%D0%BA%D1%82%D0%B8%D0%B2%D0%BD%D0%BE%D1%81%D1%82%D1%8C_%D0%A1%D0%98%D0%97_%D0%BE%D1%80%D0%B3%D0%B0%D0%BD%D0%B0_%D1%81%D0%BB%D1%83%D1%85%D0%B0.jpg"},{"file":"assets/gallery-02.jpg","source":"https://commons.wikimedia.org/wiki/File:Sandblasting_with_protective_gear_(9245784107).jpg"},{"file":"assets/gallery-03.jpg","source":"https://commons.wikimedia.org/wiki/File:PPE_for_spraying_truck_bed_liners_(8867470001).jpg"},{"file":"assets/gallery-04.jpg","source":"https://commons.wikimedia.org/wiki/File:PPE_for_spraying_truck_bed_liners_(8867468457).jpg"},{"file":"assets/gallery-05.jpg","source":"https://commons.wikimedia.org/wiki/File:PPE_for_spraying_truck_bed_liners_(8867467103).jpg"},{"file":"assets/gallery-06.jpg","source":"https://commons.wikimedia.org/wiki/File:PPE_for_spraying_truck_bed_liners_(8868076830).jpg"},{"file":"assets/gallery-07.jpg","source":"https://commons.wikimedia.org/wiki/File:PPE_for_spraying_truck_bed_liners_(8868075440).jpg"},{"file":"assets/gallery-08.jpg","source":"https://commons.wikimedia.org/wiki/File:%D0%A3%D1%85%D1%83%D0%B4%D1%88%D0%B5%D0%BD%D0%B8%D0%B5_%D1%81%D0%BB%D1%83%D1%85%D0%B0_%D0%BF%D1%80%D0%B8_%D0%B2%D0%BE%D0%B7%D0%B4%D0%B5%D0%B9%D1%81%D1%82%D0%B2%D0%B8%D0%B8_%D1%88%D1%83%D0%BC%D0%B0.jpg"},{"file":"assets/gallery-09.jpg","source":"https://commons.wikimedia.org/wiki/File:%D0%A1%D0%98%D0%97-%D1%81%D0%B2%D0%B0%D1%80%D1%89%D0%B8%D0%BA%D0%B0-%D0%BE%D1%82-%D0%B8%D0%B7%D0%BB%D1%83%D1%87%D0%B5%D0%BD%D0%B8%D1%8F-%D0%B8-%D0%B4%D1%8B%D0%BC%D0%B0-2.jpg"},{"file":"assets/gallery-10.jpg","source":"https://commons.wikimedia.org/wiki/File:%D0%A1%D0%98%D0%97%D0%9E%D0%94-%D1%81-%D0%BF%D1%80%D0%B8%D0%BD%D1%83%D0%B4%D0%B8%D1%82%D0%B5%D0%BB%D1%8C%D0%BD%D0%BE%D0%B9-%D0%BF%D0%BE%D0%B4%D0%B0%D1%87%D0%B5%D0%B9-%D0%B2%D0%BE%D0%B7%D0%B4%D1%83%D1%85%D0%B0-%D0%BF%D0%BE%D0%B4-%D0%BA%D0%B0%D0%BF%D1%8E%D1%88%D0%BE%D0%BD.jpg"}],"7":[{"file":"assets/gallery-01.jpg","source":"https://commons.wikimedia.org/wiki/File:Performance_of_a_Kazakh_folk_music_ensemble.jpg"}],"15":[],"20":[],"25":[],"23":[],"6":[{"file":"assets/gallery-01.jpg","source":"https://commons.wikimedia.org/wiki/File:The_America_Israel_Cultural_Foundation_invited_famous_violinist_Yehudi_Menuhin_to_impart_his_knowledge_to_young_Israeli_students_(FL63040825).jpg"},{"file":"assets/gallery-02.jpg","source":"https://commons.wikimedia.org/wiki/File:The_America_Israel_Cultural_Foundation_invited_famous_violinist_Yehudi_Menuhin_to_impart_his_knowledge_to_young_Israeli_students_(FL63040835).jpg"},{"file":"assets/gallery-03.jpg","source":"https://commons.wikimedia.org/wiki/File:The_America_Israel_Cultural_Foundation_invited_famous_violinist_Yehudi_Menuhin_to_impart_his_knowledge_to_young_Israeli_students_(FL63040858).jpg"},{"file":"assets/gallery-04.jpg","source":"https://commons.wikimedia.org/wiki/File:The_America_Israel_Cultural_Foundation_invited_famous_violinist_Yehudi_Menuhin_to_impart_his_knowledge_to_young_Israeli_students_(FL63040870).jpg"},{"file":"assets/gallery-05.jpg","source":"https://commons.wikimedia.org/wiki/File:The_America_Israel_Cultural_Foundation_invited_famous_violinist_Yehudi_Menuhin_to_impart_his_knowledge_to_young_Israeli_students_(FL63040927).jpg"},{"file":"assets/gallery-06.jpg","source":"https://commons.wikimedia.org/wiki/File:The_America_Israel_Cultural_Foundation_invited_famous_violinist_Yehudi_Menuhin_to_impart_his_knowledge_to_young_Israeli_students_(FL63040935).jpg"},{"file":"assets/gallery-07.jpg","source":"https://commons.wikimedia.org/wiki/File:The_America_Israel_Cultural_Foundation_invited_famous_violinist_Yehudi_Menuhin_to_impart_his_knowledge_to_young_Israeli_students_(FL63040956).jpg"},{"file":"assets/gallery-08.jpg","source":"https://commons.wikimedia.org/wiki/File:The_America_Israel_Cultural_Foundation_invited_famous_violinist_Yehudi_Menuhin_to_impart_his_knowledge_to_young_Israeli_students_(FL63040965).jpg"},{"file":"assets/gallery-09.jpg","source":"https://commons.wikimedia.org/wiki/File:The_America_Israel_Cultural_Foundation_invited_famous_violinist_Yehudi_Menuhin_to_impart_his_knowledge_to_young_Israeli_students_(FL63040970).jpg"},{"file":"assets/gallery-10.jpg","source":"https://commons.wikimedia.org/wiki/File:The_America_Israel_Cultural_Foundation_invited_famous_violinist_Yehudi_Menuhin_to_impart_his_knowledge_to_young_Israeli_students_(FL63040975).jpg"}],"4":[{"file":"assets/gallery-01.jpg","source":"https://commons.wikimedia.org/wiki/File:Morgan_Car_Factory_-_geograph.org.uk_-_3329623.jpg"},{"file":"assets/gallery-02.jpg","source":"https://commons.wikimedia.org/wiki/File:Madelvic_Car_Factory_Production_Block.jpg"},{"file":"assets/gallery-03.jpg","source":"https://commons.wikimedia.org/wiki/File:001_Car_factory_assembly_line_-_Opel_factory_in_Gliwice,_Poland.jpg"},{"file":"assets/gallery-04.jpg","source":"https://commons.wikimedia.org/wiki/File:002_Production_line_-_car_assembly_line_in_General_Motors_Manufacturing_Poland_-_Gliwice,_Poland.jpg"},{"file":"assets/gallery-05.jpg","source":"https://commons.wikimedia.org/wiki/File:003_Car_dashboard_manufacturing_process_-_Opel_car_factory_in_Gliwice,_Poland.jpg"},{"file":"assets/gallery-06.jpg","source":"https://commons.wikimedia.org/wiki/File:004_Car_dyno_testing_-_new_car_test_of_Opel_Astra_K_at_Opel_factory_in_Gliwice,_Poland.jpg"},{"file":"assets/gallery-07.jpg","source":"https://commons.wikimedia.org/wiki/File:DSCN8723_Madelvic_Car_Factory_production_hall.jpg"},{"file":"assets/gallery-08.jpg","source":"https://commons.wikimedia.org/wiki/File:DSCN8724_Madelvic_Car_Factory_production_hall.jpg"},{"file":"assets/gallery-09.jpg","source":"https://commons.wikimedia.org/wiki/File:Madelvic_Car_Factory_production_hall_(cropped).jpg"},{"file":"assets/gallery-10.jpg","source":"https://commons.wikimedia.org/wiki/File:Madelvic_Car_Factory_Administration_Block_(cropped).jpg"}],"13":[],"26":[]};

    const lessonNode = document.getElementById("lessonData");

    if (!lessonNode) return;

    let lesson;

    try {
        lesson = JSON.parse(lessonNode.textContent);
    }
    catch (error) {
        console.error("Сабақ деректерін оқу қатесі",error);
        return;
    }

    const photos = PHOTO_DATA[String(lesson.id)] || [];

    const sections = [
        ["page0","Басты бет"],
        ["page1","Тақырыпты түсіндіру"],
        ["page2","Терең талдау"],
        ["page3","Қазақ тілі ережесі"],
        ["page4","Терминдер"]
    ];

    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g,c=>({
            "&":"&amp;",
            "<":"&lt;",
            ">":"&gt;",
            '"':"&quot;",
            "'":"&#39;"
        })[c]);
    }

    sections.forEach(([pageId,label],sectionIndex) => {

        const page = document.getElementById(pageId);

        if (!page) return;

        // Қайтадан қосылып кетпеуі үшін
        const oldGallery = page.querySelector(
            ".darkhan-ten-gallery"
        );

        if (oldGallery) oldGallery.remove();

        const start = sectionIndex * 2;
        const selectedPhotos = photos.slice(start,start+2);

        if (!selectedPhotos.length) return;

        const gallery = document.createElement("div");
        gallery.className = "darkhan-ten-gallery";

        gallery.innerHTML = selectedPhotos.map((photo,index)=>`
            <figure class="darkhan-ten-photo">
                <img
                    src="${escapeHTML(photo.file)}"
                    alt="${escapeHTML(lesson.category)}"
                    loading="${sectionIndex===0?'eager':'lazy'}"
                >

                <figcaption>
                    ${escapeHTML(label)}
                    — сурет ${start+index+1}

                    ${photo.source ? `
                      <div>
                        <a href="${escapeHTML(photo.source)}"
                           target="_blank"
                           rel="noopener noreferrer">
                           Фото дереккөзі
                        </a>
                      </div>` : ""}
                </figcaption>
            </figure>
        `).join("");

        page.appendChild(gallery);
    });

    console.log(
        "Сабақ фотолары:",
        lesson.id,
        photos.length
    );
})();