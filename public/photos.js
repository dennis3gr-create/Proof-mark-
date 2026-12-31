// Real photos for the hot hoax card, by theme. All from Wikimedia Commons under free licences: [file, photographer, licence].
window.PHOTOS = {
 health: [
  ["6/6f/Vero_Cell_COVID-19_vaccine_vial%2C_cotton_swab_and_syringe.jpg", "Ajay Kumar Chaurasiya", "CC BY-SA 4.0"],
  ["c/cf/Japanese_female_scientist_wearing_plastic_gloves_holding_syringe_and_vial%2C_researching_a_coronavirus_vaccine_%2850739007612%29.jpg", "Japanexperterna.se", "CC BY 2.0"],
  ["c/c0/Comirnaty_Omicron_XBB.1.5_vial_and_influenza_vaccine_2023.jpg", "Whispyhistory", "CC BY-SA 4.0"]
 ],
 sea: [
  ["8/8d/Arothron_hispidus_is_kissing_my_camera_at_Big_Island_of_Hawaii.jpg", "Brocken Inaglory", "CC BY-SA 3.0"],
  ["b/b0/Canthigaster_valentini_1.jpg", "Jenny (JennyHuang)", "CC BY 2.0"]
 ],
 sky: [
  ["c/cf/Drone_light_show_for_the_2026_Telluride_Film_Festival.jpg", "Hannah Clover", "CC BY 4.0"],
  ["5/52/Brunei_Fireworks_%26_Drone_Light_Show_2024_18.jpg", "Pangalau", "CC BY-SA 4.0"],
  ["b/b8/Laser_Towards_Milky_Ways_Centre.jpg", "ESO/Yuri Beletsky", "CC BY 4.0"],
  ["b/b4/ALMA_and_a_Starry_Night.jpg", "ESO/B. Tafreshi (twanight.org)", "CC BY 4.0"]
 ],
 money: [
  ["6/65/Euro_coins_and_banknotes.jpg", "Avij", "Public domain"],
  ["2/2f/Wallet_and_money_20170827.jpg", "Santeri Viinamäki", "CC BY-SA 4.0"],
  ["d/db/Euro_50_cent.jpg", "José Carlos Casimiro", "CC BY-SA 2.0"]
 ],
 social: [
  ["e/e3/Social_Media_App_Icons_On_The_Screen_of_A_Smartphone.jpg", "mikemacmarketing", "CC BY 2.0"]
 ],
 video: [
  ["c/c8/Sony_television_camera_with_DIGI_SUPER_86II_xs_20120211a.jpg", "ArildV", "CC BY-SA 3.0"],
  ["c/c6/Face-Off_Robonaut.jpg", "NASA/Robert Markowitz", "Public domain"],
  ["0/01/Flickr_-_law_keven_-_Clockwork_Robot....jpg", "Keven Law", "CC BY-SA 2.0"]
 ],
 photo: [
  ["0/08/Sony_Alpha_7R_IV_body_with_Sony_Zeiss_55mm_lens.jpg", "Franz van Duns", "CC BY-SA 4.0"],
  ["1/10/Emitar_lens_02.jpg", "LoMit", "CC BY-SA 4.0"],
  ["b/b7/Camera_lens_Helios_44_M.jpg", "Dmitry Makeev", "CC BY-SA 4.0"]
 ],
 power: [
  ["5/58/Parlement_europ%C3%A9en_-_h%C3%A9micycle_%28Strasbourg%29_%281%29.jpg", "Gzen92", "CC BY-SA 4.0"],
  ["3/37/News_Microphones_at_Press_Conference.jpg", "Tony Webster", "CC BY 2.0"],
  ["1/14/Griechisches_Parlament.jpg", "Thomas Wolf, www.foto-tw.de", "CC BY-SA 3.0 de"],
  ["3/3d/Vouli%2C_inside_hellenic_Parliament%2C_Athens%2C_Greece.jpg", "Jebulon", "CC0"]
 ],
 news: [
  ["e/eb/Newspaper_Stack_%288582618448%29.jpg", "Babak Farrokhi", "CC BY 2.0"],
  ["4/40/Stacked_newspapers_%288125267205%29_%282%29.jpg", "psyberartist", "CC BY 2.0"],
  ["e/e6/Boston_Korea_newspapers_at_H_Mart_Burlington.jpg", "Chang at Boston Korea", "CC BY 4.0"]
 ]
};
window.photoInfo = ([f, by, lic]) => {
  const n = f.split('/').pop(), m = /^CC (BY(?:-SA)?) (\d\.\d)( de)?$/.exec(lic);
  return { src: `https://thumb.wikimedia.org/wikipedia/commons/thumb/${f}/960px-${n}`, page: 'https://commons.wikimedia.org/wiki/File:' + n, by, lic,
    licUrl: m ? `https://creativecommons.org/licenses/${m[1].toLowerCase()}/${m[2]}/${m[3] ? 'de/' : ''}` : lic === 'CC0' ? 'https://creativecommons.org/publicdomain/zero/1.0/' : '' };
};
