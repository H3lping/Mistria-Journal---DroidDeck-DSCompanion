"""Read only the latest numbered Mistria vault. No networking or save writes."""
import json,os,re,zlib
KEYS=set('acorn alda_bronze_sword alda_clay_pot alda_feather_pendant alda_gem_bracelet alda_mural_tablet aldarian_gauntlet aldarian_sword aldarian_war_banner alligator_gar alpaca_wool amber_trapped_insect amberjack anchovy ancient_crystal_goblet ancient_firefly ancient_gold_coin ancient_horn_circlet ancient_royal_scepter ancient_stone_lantern angel_fish animal_currency ant ant_queen apple apple_honey_curry apple_juice apple_pie archerfish armored_bass ash_mushroom bait_thief baked_potato baked_sweetroot barb basic_wood basil beach_hopper beer beet beet_salad beet_soup bell_berry berries_and_cream berry_bowl big_bee biggest_beetle black_tablet blackberry blackberry_jam blue_conch_shell blue_crab blueberry blueberry_jam bluefish bluegill bowfish braised_burdock braised_carrots bread breaded_catfish bream breath_of_fire breath_of_flame brightbulb_moth bristle broccoli brown_bullhead brown_trout bug_pheromone_legendary bug_pheromone_rare bug_pheromone_uncommon bull_horn bullfrog bumblebee burbot burdock_root butter butterfish butterfly cabbage cabbage_slaw caldosian_breastplate caldosian_chocolate_cake caldosian_drinking_horn caldosian_emperor_bust caldosian_sword candelabra_seadragon candied_lemon_peel candied_strawberries canned_sardines caramel_candy caramelized_moon_fruit carp carrot caterpillar catfish catmint cattail cattail_fluff cauliflower cauliflower_curry cave_eel cave_kelp cave_mushroom cave_shark cave_shrimp celosia char cheese cherry cherry_cobbler cherry_fish cherry_tart chestnut chicken_egg chickpea_curry chili_coconut_curry chili_pepper chirping_fern chocolate chocolate_cake chrysanthemum chub cicada cicada_nymph clam_chowder clay clay_amphora coconut coconut_cream_pie coconut_milk cod cod_with_thyme coelacanth coffee coin_lump completely_wrong_map cooktop_beetle copper_beetle copper_ingot copper_nugget_beetle copper_ore copper_rockfish coral coral_mantis corn cosmos cow_milk crab crab_cakes crab_statue cranberry cranberry_juice cranberry_orange_scone crayfish_etouffee cricket criminal_confession crispy_fried_earthshroom crocus crucian_carp crunchy_chickpeas crystal crystal_apple crystal_berries crystal_berry_pie crystal_caterpillar crystal_rose crystal_wing_moth crystalline_cricket cucumber cucumber_salad cup_of_tea curry_powder dace daffodil daikon_radish daisy dandelion dart deep_earthworm deep_sea_soup deluxe_curry deluxe_honey deluxe_small_animal_feed dense_water diamond diamond_backed_mirror diamond_beetle dill dog_treat dragon_claw dragon_forged_bracelet dragon_forged_core dragon_forged_fang dragon_forged_horn dragon_forged_powder dragon_horn_beetle dragon_pact_tablet dragon_scale dragonfly dried_squid duck_egg duck_feather duck_mayonnaise earth_eel earth_infused_stone earthshroom egg emerald emerald_horned_charger essence_blossom ethereal_grass faceted_rock_gem fairy_bee family_crest_pendant feather fennel fiber fiddlehead fire_crystal fire_wasp firefly firesail_fish fish_bait_rare fish_bait_uncommon fish_skewer fish_skewers fish_stew fish_tacos flame_pepper flathead_catfish flint_arrowhead flour flower_bee flower_crown_beetle fog_orchid forest_perch fossilized_egg fossilized_mandrake_root freshwater_eel fried_rice frog frost_flutter_butterfly frost_lily fur_bee fuzzy_moth garlic garlic_bread gathering_basket gazer gazpacho gem_shard_caterpillar giant_fish_scale giant_jellyfish giant_koi giant_tilapia giant_worm glass glowberry glowberry_cookies glowing_mushroom gold_ingot gold_ore golden_alpaca_wool golden_bristle golden_bull_horn golden_butter golden_cheese golden_cheesecake golden_cookies golden_cow_milk golden_duck_egg golden_duck_feather golden_duck_mayonnaise golden_eel golden_egg golden_feather golden_horse_hair golden_mayonnaise golden_milk golden_rabbit_wool golden_rooster_feather golden_sheep_wool golden_shiner goldfish grape_juice grass_seed grasshopper grayling green_tea grilled_cheese grilled_corn grilled_eel_rice_bowl grouper hake halibut hard_boiled_egg hard_wood hardened_essence harvest_plate head_miners_helmet heather herb_salad hermit_crab hermit_snail herring hidden_beetle holly honey honey_deluxe honey_legendary honey_premium honeycomb horse_hair horse_mackerel horseradish horseradish_salmon hot_chocolate hot_cocoa hot_potato hot_toddy hummingbird_hawk_moth hydrangea ice_cream_sundae iced_coffee icehopper inchworm incredibly_hot_pot iris iron_fish iron_ingot iron_ore jade_dulse jam_sandwich jasmine jasmine_tea jewel_beetle killifish king_crab koi ladybug lake_chub lake_trout lamprey lantern_moth latte lava_chestnuts lava_piranha lava_snail lavender_tea leaf_fish leafhopper legendary_bug_pheromones legendary_honey lemon lemon_cake lemon_pie lemonade lightning_dragonfly lightning_fish lilac loach loaded_baked_potato loam_caterpillar lobster lobster_roll lost_crown_of_aldaria luminescent_crab luna_moth mackerel mackerel_sashimi magma_beetle marigold marmalade massive_minnow mayonnaise mermaids_comb message_in_a_bottle metal_leaf meteorite middlemist milk mine_cricket miners_helmet miners_mushroom_stew miners_pickaxe miners_rucksack miners_slab mines_mussels mini_whale_shark minnow mist_crystal mist_flute mist_scroll mistmoth mistril_ingot mistril_ore misty_black_mirror misty_feather_quill mocha monarch_butterfly monster_block monster_cookie monster_cookies monster_fang monster_horn monster_mash monster_powder monster_shell monster_whisker monster_wing mont_blanc moon_fruit moon_fruit_cake moonlight_bee morel_mushroom mote_firefly mullet mushroom_brew mushroom_rice mushroom_steak_dinner muskie muttering_cube narrows_moss nettle newt night_queen oarfish obsidian obsidian_blade ocean_sunfish oil onion onion_soup orange orange_juice orchid_mantis ore_copper ore_diamond ore_emerald ore_gold ore_iron ore_mistril ore_pink_diamond ore_ruby ore_sapphire ore_silver ore_stone oregano oyster_mushroom paddlefish pan_fried_bream pan_fried_salmon pan_fried_snapper paper parchment_moth peach peaches_and_cream pear peas peat pebble_minnow perch perch_risotto perfect_copper_ore perfect_diamond perfect_emerald perfect_gold_ore perfect_iron_ore perfect_mistril_ore perfect_pink_diamond perfect_ruby perfect_sapphire perfect_silver_ore petalhopper petrified_wood pike pinecone pineshroom pineshroom_toast pink_diamond pink_scallop_shell pizza plum_blossom poached_pear poinsettia pollock pomegranate pomegranate_juice pomegranate_sorbet pond_skater porcelain_figure porcelain_figurine potato praying_mantis premium_honey pudding puddle_spider pumpkin pumpkin_pie pumpkin_stew purple_mushroom quality_small_animal_feed queens_birdwing quiche rabbit_wool rainbow_geode rainbow_seaweed rainbow_trout rare_bug_pheromones rare_fish_bait razorback really_round_rock red_obsidian red_snapper red_snapper_sushi red_toadstool red_wine relic_crab rhinoceros_beetle rice rice_stalk ritual_beads ritual_chalice ritual_incense_burner ritual_scepter ritual_tablet river_snail roasted_cauliflower roasted_chestnuts roasted_rice_tea roasted_sweet_potato rock_guppy rock_roach rock_salt rock_statue rock_with_a_hole rockbiter rockroot roly_poly rooster_feather rose rose_hip rose_hip_jam rose_tea rosemary rosemary_garlic_noodles rubber_fish ruby rusted_shield rusted_treasure_chest sage saint_mantis salmon salmon_sashimi salted_watermelon sand_bug sand_dollar sand_lance sapphire sapphire_betta sardine sauger saury sauteed_snow_peas sea_bass sea_bream_rice sea_glass sea_grapes sea_scarab sea_urchin seafood_boil seafood_snow_pea_noodles seaweed seaweed_salad seriously_square_stone sesame_broccoli sesame_tuna_bowl shad shadow_bass shadow_flower shale_grass shard_mass shardfin shards shark sheep_wool shiny_bead shortcut_scroll shrimp silver_ingot silver_ore silver_redhorse silver_squid simmered_daikon singing_katydid sliced_turnip smallmouth_bass smoke_moth smoked_trout_soup snail snapdragon snow_fish snow_peas snowball_beetle snowdrop_anemone sod sour_lemon_cake soy_sauce speedy_snail spell_fruit spell_fruit_parfait spicy_cheddar_biscuit spicy_corn spicy_crab_sushi spicy_water_chestnuts spirit_mushroom spirit_mushroom_tea spirula_shell spring_galette spring_salad starlight_coral statuette_of_caldarus steamed_broccoli stingray stone stone_horse stone_loach stone_shell strawberries_and_cream strawberry strawberry_shortcake strawhopper striped_bass strobe_firefly sugar sugar_cane sulfur_crab summer_salad sunflower sunny sunset_moth surf_beetle sushi_platter sweet_bee sweet_potato sweet_potato_pie sweet_sesame_balls sweetfish sweetroot tarpon tea tea_with_lemon temple_flower thorn_vine thyme tide_lettuce tide_salad tidestone tiger_swallowtail_butterfly tilapia tin_lunchbox tiny_dinosaur_skeleton tiny_volcano toasted_sunflower_seeds tomato tomato_soup trail_mix transparent_jellyfish trilobite_fossil trout tulip tuna tuna_sashimi tunnel_millipede turnip turnip__cabbage_salad turnip__potato_gratin turnip_and_cabbage_salad turnip_and_potato_gratin turtle ultimate_small_animal_feed uncommon_bug_pheromones uncommon_fish_bait underseaweed unknown_dragon_statuette upper_mines_mushroom vegetable_pot_pie vegetable_quiche vegetable_soup veggie_sub_sandwich vintage_brush vintage_cow_bell vintage_hammer vintage_sickle vintage_watering_can viola void_herb void_pearl void_powder void_snail void_stone voidite walking_leaf walking_stick walleye walnut warm_rock water_balloon_fish water_chestnut_fritters water_sphere waterbug waterfly watermelon weightless_stone wheat white_perch white_wine wild_berries wild_berry_jam wild_berry_pie wild_berry_scone wild_grapes wild_leek wild_mushroom wildberry_pie wildberry_scone windleaf_butterfly winged_shrimp winter_stew wintergreen_berry wintergreen_ice_cream winterpillar wood worm worn_pendant written_root'.split())
def result(msg,slot='',date=None,crops=None):
    return dict(Status=msg,Slot=slot,Date=date,Crops=crops)

# Only emit bounded numeric calendar data under fixed diagnostic labels.
def clock_fields(g):
    fields={}
    allowed=set("day days today time clock date year season day_of_month day_of_season day_of_year day_of_week time_of_day day_index days_played days_passed total_days day_number current_day current_time current_date current_season current_year world_time game_time calendar_time timestamp time_seconds day_in_season season_day day_count day_of_game days_elapsed day_of_spring current_day_of_season current_month month weekday".split())
    def visit(d,prefix,depth):
        if type(d)!=dict or depth>2:return
        for key,value in d.items():
            key=re.sub(r'(?<!^)(?=[A-Z])','_',key).lower()
            if key in allowed and type(value) in (int,float) and abs(value)<=1e12:
                fields[prefix+key]=round(value,3)
            if key in ('time','clock','date','calendar','world','game_time','t2_world_facts'):
                visit(value,prefix+('facts' if key=='t2_world_facts' else key)+'.',depth+1)
    visit(g,'',0)
    return fields


QUEST=set('acorn apple apple_pie archerfish armored_bass axe_silver baked_potato basic_wood basil beet beet_soup bell_berry bell_berry_bakewell_tart blackberry blueberry blueberry_jam bomb breath_of_fire breath_of_spring bristle broccoli bug_pheromone_common bug_pheromone_rare bug_pheromone_uncommon bull_horn burdock_root butter butterfly cabbage carrot caterpillar catfish cauliflower cave_kelp celosia cheese cherry cherry_tart chestnut chili_pepper chrysanthemum clam clay coconut cod coelacanth coffee copper_beetle copper_ingot coral coral_mantis corn cow_milk crab cranberry crocus crystal crystal_berries cucumber daikon_radish deep_earthworm dill dog_treat dragon_forged_bracelet dragon_forged_core dragon_forged_fang dragon_forged_horn dragon_forged_powder dragon_horn_beetle duck_egg duck_mayonnaise earthshroom egg faceted_rock_gem feather fennel fiber fiddlehead fire_crystal fire_wasp firesail_fish fish_bait_common fish_bait_rare fish_bait_uncommon fog_orchid freshwater_eel freshwater_oyster fried_rice frog garlic glass glowberry glowing_mushroom goby gold_ingot golden_butter golden_cookies golden_duck_mayonnaise grilled_corn hard_wood hay haydens_weathervane heather holly honey_deluxe honey_legendary honey_premium horse_hair horseradish ice_block iron_armor iron_ingot lake_trout lantern_moth latte lemon lilac lobster marigold middlemist miners_pickaxe mistril_ingot monster_core monster_fang monster_horn monster_mash monster_powder monster_shell mont_blanc moon_fruit morel_mushroom mullet mushroom_rice net_copper night_queen noodles obsidian onion orange ore_copper ore_diamond ore_emerald ore_gold ore_iron ore_mistril ore_pink_diamond ore_ruby ore_sapphire ore_silver ore_stone oyster_mushroom peach pear peas peat perch pike pineshroom pink_scallop_shell poached_pear pomegranate pomegranate_juice pond_skater potato pudding pumpkin pumpkin_pie queen_berry rabbit_wool really_round_rock red_toadstool red_wine refined_stone rice rice_stalk riceball rockroot rose rose_hip rosemary salmon salted_watermelon sap sealing_scroll seaweed sesame shadow_flower shards sheep_wool shovel_copper shovel_iron silver_ingot singing_katydid smallmouth_bass smoke_moth snail snow_peas snowdrop_anemone sod spell_fruit spirit_mushroom_tea spooky_haybale spring_galette starter_bird_house_red starter_potted_plant starter_scarecrow starter_shipping_box starter_wood_fence stone_loach strawberry striped_bass sugar_cane sunflower sushi_platter sweet_potato sword_corrupted_mistril sword_silver tea temple_flower thorn_vine thyme tidestone tilapia tomato tomato_soup trail_mix trout tuna_sashimi turnip ultimate_hay ultimate_small_animal_feed underseaweed upper_mines_mushroom void_herb void_pearl void_powder void_stone voidite walnut water_chestnut watering_can_iron watermelon wheat wild_berries wild_grapes wild_leek worm written_root'.split())
STOCK=KEYS|QUEST
def record(found,key,node):
    q=next((node[k] for k in ('quantity','count','stack_size','amount','stack_count','item_count','stack_quantity','stack') if k in node),None)
    if type(q) in (int,float) and q<=0:return
    if type(q) not in (int,float) or not 1<=q<=999999 or int(q)!=q:q=None
    if key not in found:found[key]=q
    elif found[key] is None or q is None:found[key]=None
    else:found[key]+=q

def inventory(node, found, depth=0):
    if depth>10:return False
    if isinstance(node,list):
        ok=not node
        for part in node:ok=inventory(part,found,depth+1) or ok
        return ok
    if not isinstance(node,dict):return False
    if node.get('quantity',node.get('count',1))==0:return True
    key=node.get('item_id',node.get('item',node.get('id')))
    if isinstance(key,str) and key in STOCK:record(found,key,node)
    ok='item_id' in node or (isinstance(key,str) and key in STOCK)
    for field in ('members','items','slots','inventory','contents','storage','item','data','container'):
        if field in node:ok=inventory(node[field],found,depth+1) or ok
    return ok


# P3 storage scan. Keep only catalog IDs, never raw room data or custom labels.
def chests(node,found,stats,room=False,explicit=False,depth=0,group=False):
    if depth>28:return False
    if isinstance(node,list):
        ok=False
        for part in node:
            if isinstance(part,(dict,list)):
                ok=chests(part,found,stats,room,explicit,depth+1,group) or ok
        return ok
    if not isinstance(node,dict):return False
    labels=[v.lower() for k,v in node.items() if isinstance(v,str) and k.lower() in
        ('id','type','kind','object','object_id','item_id','prototype','object_name','obj_id','furniture_id','sprite','key','prototype_id','furniture','object_type','container_type','storage_type','object_key')]
    def excluded(t):
        return any(x in t for x in ('shipping','shop','vendor','reward','mailbox','trash','lost_found','donation','fridge','merchant','sell_bin','mill_input','mill_output','fish_trap','feed_bin','loot','treasure'))
    if any(excluded(t) for t in labels):return False
    def ischest(t):
        return bool(re.search(r'(^|[^a-z])chests?([^a-z]|$)',t))
    explicit=explicit or any(ischest(t) for t in labels)
    seen=False
    if explicit:stats['tagged']+=1
    if explicit or group:
        key=node.get('item_id',node.get('item',node.get('id')))
        if isinstance(key,str) and key in STOCK and (explicit or 'item_id' in node):
            if node.get('quantity',node.get('count',1))!=0:record(found,key,node)
            seen=True
        if 'item_id' in node:seen=True
    for k,v in node.items():
        if not isinstance(v,(dict,list)):continue
        tag=k.lower()
        if excluded(tag):continue
        if tag=='inventories':stats['groups']+=1
        if tag=='members':stats['slots']+=1
        next_explicit=explicit or ischest(tag)
        next_group=group or (room and tag=='inventories')
        if (next_explicit or next_group) and tag in ('members','slots','items','inventory','contents') and v==[]:
            seen=True
        if tag in ('recipes','history','museum_progress','items_sold','requirements','costs','input','output'):continue
        seen=chests(v,found,stats,room,next_explicit,depth+1,next_group) or seen
    return seen

# Only return a known numeric landmark. Never infer a location from a room file's presence.
ROOMS={'beach': 2, 'deep_woods': 5, 'dungeon': 10, 'eastern_road': 3, 'farm': 0, 'haydens_farm': 8, 'narrows': 4, 'summit': 7, 'town': 1, 'western_ruins': 6, 'inn': 17, 'jo_and_hemlocks_room': 17, 'blacksmith_store': 19, 'blacksmith_room_left': 19, 'blacksmith_room_right': 19, 'landens_house_f1': 3, 'landens_house_f2': 3, 'bathhouse_change_room': 21, 'bathhouse_bedroom': 21, 'clinic_f2': 22, 'general_store_home': 18, 'manor_house_entry': 16, 'manor_house_dining_room': 16, 'adelines_bedroom': 16, 'adelines_office': 16, 'eilands_bedroom': 16, 'eilands_office': 16, 'haydens_house': 8, 'haydens_bedroom': 8, 'terithias_house': 2, 'mines_entry': 10, 'museum_entry': 23, 'playerhome': 0, 'player_home': 0, 'farmhouse': 0, 'player_house': 0, 'farm_house': 0, 'mistria': 1, 'museum': 23, 'clinic': 22, 'general_store': 18, 'mines': 10, 'bathhouse': 21, 'blacksmith': 19, 'carpenter': 3, 'sweetwater_farm': 8}
def saved_room(g):
    for key in ('current_room','room_id','room','current_location','location','room_name','player_room'):
        room=g.get(key)
        if isinstance(room,dict):room=room.get('id',room.get('name'))
        if isinstance(room,str):
            room=re.sub(r'^(rm_|room_)','',room.lower().replace(' ','_'))
            if room in ROOMS:return ROOMS[room]
    return None

def decode(path):
    if path.is_symlink() or getattr(path,'is_junction',lambda:False)():raise ValueError()
    with open(path,'rb',opener=lambda p,f:os.open(p,f|getattr(os,"O_NOFOLLOW",0))) as stream:
        buf=stream.read(32*1024*1024+1)
    if len(buf)>32*1024*1024: raise ValueError()
    dec=zlib.decompressobj()
    data=dec.decompress(buf,64*1024*1024)
    if not dec.eof: raise ValueError()
    pos=0
    def take(n):
        nonlocal pos
        if pos+n>len(data):raise ValueError()
        pos+=n
        return data[pos-n:pos]
    def number():return int.from_bytes(take(8),'little')
    count=number()
    if count>50000:raise ValueError()
    fields={}
    stats=dict(tagged=0,groups=0,slots=0)
    pockets={};storage={};bag_ok=chest_ok=False
    places={}
    crops=None
    for _ in range(count):
        name=take(number())
        payload=take(number())
        raw=name.lower()
        room=bool(re.search(rb'(^|[^a-z])(farm|farmhouse|player_?home|player_?house|farm_?house)([^a-z]|$)',raw))
        name=raw.split(b'/')[-1].split(b'.')[0]
        try:g=json.loads(payload)
        except (ValueError,RecursionError):continue
        if name==b'player' and isinstance(g,dict):
            bag_ok=inventory(g.get('inventory'),pockets) or bag_ok
        if name!=b'player' and not any(k in raw for k in (b'shipping',b'shop',b'reward',b'loot')):
            chest_ok=chests(g,storage,stats,room or name==b'inventories',name in (b'chest',b'chests'),group=name==b'inventories') or chest_ok
        if name not in (b'gamedata',b'player',b'header',b'calendar',b'world') or not isinstance(g,dict):continue
        if name in (b'player',b'header',b'gamedata'):
            places[name]=saved_room(g)
        prefix='' if name==b'gamedata' else name.decode()+'.'
        fields.update({prefix+k:v for k,v in clock_fields(g).items()})
        if name==b'gamedata':
            items=g.get('museum_progress')
            if isinstance(items,list) and all(isinstance(x,str) for x in items):
                crops=sorted(KEYS.intersection(items))
    if crops is None and not fields:raise ValueError()
    out=result('Save read',path.name,None,crops)
    out['Area']=next((places[k] for k in (b'player',b'header',b'gamedata') if places.get(k) is not None),None)
    out.update(Scan=stats,Pockets=sorted(pockets) if bag_ok else None,Chests=sorted(storage) if chest_ok else None,Full=True)
    out['QuestBag']={k:v for k,v in pockets.items() if k in QUEST and v}
    out['QuestChest']={k:v for k,v in storage.items() if k in QUEST and v}
    out['Clock']=dict(list(fields.items())[:24])
    return out

