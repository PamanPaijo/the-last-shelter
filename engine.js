'use strict';

// THE LAST SHELTER — deterministic branching engine v2.2
// This is a playable systems prototype, not the final narrative script.

const ENDINGS = [
  ['E01','Beyond Survival','A New Dawn','Accepted','United','All Safe','Habitable'],
  ['E02','Beyond Survival','The Lasting Light','Accepted','United','All Safe','Damaged'],
  ['E03','A New Beginning','A Hopeful Departure','Accepted','United','Some Safe','Habitable'],
  ['E04','A New Beginning','The Divided Rescue','Accepted','Divided','All Safe','Habitable'],
  ['E05','A New Beginning','The Question of Leadership','Questioned','United','All Safe','Habitable'],
  ['E06','Fragile Hope','The Empty Victory','Accepted','United','Majority Not Saved','Habitable'],
  ['E07','Fragile Hope','The Uncertain Tomorrow','Questioned','United','Some Safe','Damaged'],
  ['E08','Fragile Hope','The Broken Alliance','Accepted','Divided','Some Safe','Damaged'],
  ['E09','Fragile Hope','The Refuge of Doubt','Questioned','Divided','All Safe','Uninhabitable'],
  ['E10','Fragile Hope','The Fragile Order','Rejected','United','Some Safe','Habitable'],
  ['E11','Broken Shelter','The Hostile Shelter','Questioned','Hostile','Some Safe','Damaged'],
  ['E12','Broken Shelter','The Unwanted Leader','Rejected','Divided','All Safe','Damaged'],
  ['E13','Broken Shelter','Beyond the Ruins','Rejected','Hostile','Some Safe','Uninhabitable'],
  ['E14','Broken Shelter','The Cost of Authority','Accepted','Hostile','Majority Not Saved','Damaged'],
  ['E15','Total Collapse','The Final Silence','Rejected','Hostile','Majority Not Saved','Uninhabitable'],
  ['E16','Total Collapse','No One to Lead','Questioned','Hostile','Majority Not Saved','Uninhabitable']
].map(([id,tier,title,leadership,unity,evacuation,bunker]) => ({id,tier,title,leadership,unity,evacuation,bunker}));

const TRANSITIONS = {
  1:{A:['player_leads','leadership_self_assumed'],B:['player_leads','leadership_group_approved'],C:['daniel_leads','player_non_leader'],D:['daniel_leads','leadership_competence_selected']},
  2:{A:['crisis_protocol_followed'],B:['marcus_given_authority'],C:['vulnerable_survivors_relocated'],D:['crisis_collective_response']},
  3:{A:['rule_enforced','sanction_issued'],B:['second_chance_granted'],C:['rule_collectively_reviewed'],D:['rule_violation_unaddressed']},
  4:{A:['elena_medical_authority'],B:['medicine_group_decision'],C:['medicine_recovery_priority'],D:['medicine_shared_allocation']},
  5:{A:['victor_accepted','victor_inside'],B:['victor_rejected','victor_outside'],C:['victor_accepted','victor_inside','victor_supervised'],D:['victor_disclosure_revealed']},
  6:{A:['generator_repair_marcus'],B:['power_conservation'],C:['backup_generator_activated'],D:['power_rationing_ordered']},
  7:{A:['truth_publicly_revealed'],B:['truth_under_investigation'],C:['truth_confrontation'],D:['truth_withheld']},
  8:{A:['transmission_reply_sent'],B:['transmission_verified'],C:['survivor_coordinates_sent'],D:['transmission_delayed']},
  9:{A:['first_evacuation_vulnerable_priority'],B:['first_evacuation_lottery'],C:['first_evacuation_skilled_priority'],D:['first_evacuation_readiness_priority']},
  10:{A:['maya_volunteers','voluntary_stay_process'],B:['second_evacuation_lottery'],C:['maya_voluntary_consent_confirmed','group_second_stay_decision'],D:['player_volunteers_to_stay','player_left_behind']}
};

const MAIN_IDS = ['daniel','marcus','ethan','noah','maya','elena','samuel'];

function makePerson(id, category, extra={}) {
  return {id, category, alive:true, location:'bunker', health:'healthy', trust:'neutral', relationship:'connected', travelEligible:true, selectedFirst:false, selectedSecond:false, ...extra};
}

function createInitialState(options={}) {
  const people = {};
  people.player = makePerson('player','player');
  people.daniel = makePerson('daniel','main',{role:'evacuation_coordinator',essentialSkill:true});
  people.marcus = makePerson('marcus','main',{role:'mechanic',essentialSkill:true});
  people.ethan = makePerson('ethan','main',{role:'father'});
  people.noah = makePerson('noah','main',{role:'child',vulnerable:true});
  people.maya = makePerson('maya','main',{role:'communications'});
  people.elena = makePerson('elena','main',{role:'physician',essentialSkill:true});
  people.samuel = makePerson('samuel','main',{role:'mediator'});
  people.victor = makePerson('victor','outsider',{location:'outside'});

  const anonymous = [];
  for (let i=1;i<=3;i++) anonymous.push(makePerson(`child_${i}`,'child',{vulnerable:true}));
  for (let i=1;i<=4;i++) anonymous.push(makePerson(`elderly_${i}`,'elderly',{vulnerable:true}));
  for (let i=1;i<=3;i++) anonymous.push(makePerson(`medical_${i}`,'medically_vulnerable',{vulnerable:true,isThomas:i===1}));
  for (let i=1;i<=5;i++) anonymous.push(makePerson(`skilled_${i}`,'skilled_worker',{essentialSkill:true}));
  for (let i=1;i<=7;i++) anonymous.push(makePerson(`resident_${i}`,'general_resident'));
  for (const p of anonymous) people[p.id]=p;

  return {
    currentSegment:1, choices:{}, events:[], sequence:0,
    people, anonymousIds:anonymous.map(p=>p.id),
    initialPopulation:30, victorAccepted:false,
    leader:null, leadershipEvidence:[], unityEvidence:[],
    bunker:{generator:'temporary',power:'limited',ventilation:'functional',water:'functional',structure:'stable',backupAvailable:true,repairable:true},
    communication:{replySent:false,verified:false,coordinatesSent:false,delayed:false,rescueConfirmed:false},
    transport:{firstVehicleSafe:true,secondVehicleSafe:true,firstVehicleLostContact:false},
    refuge:{available:false,occupants:[]},
    firstVehicleManifest:[],secondVehicleManifest:[],leftBehind:[],
    firstVehicleDeparted:false,secondVehicleDeparted:false,
    flags:{},
    rngSeed: options.seed ?? 20261128,
    config:{
      // These are explicit prototype assumptions and can be overridden by the game build.
      victorDisclosurePolicy: options.victorDisclosurePolicy ?? 'accepted_if_leadership_accepted_or_group_united',
      firstVehicleCapacity:20, secondVehicleCapacity:9
    }
  };
}

function record(state,id,segment,details={}) {
  state.sequence += 1;
  state.events.push({id,segment,sequence:state.sequence,details});
}
function has(state,id){ return state.events.some(e=>e.id===id); }
function recordNarrativeFact(state,id,segment,details={}) {
  const allowed = new Set(['leadership_accepted','leadership_questioned','leadership_rejected','unity_united','unity_divided','unity_hostile','victor_confirmed_safe','second_stayer_selected_by_lottery','group_decision_deadlock','maya_stays_voluntarily','player_stays_voluntarily']);
  if (!allowed.has(id)) throw new Error(`Unsupported narrative fact: ${id}`);
  record(state,id,segment,details);
}
function setFlag(state,key,value=true){ state.flags[key]=value; }
function aliveAndHere(p){ return !!p && p.alive && p.location==='bunker'; }
function currentResidents(state){ return Object.values(state.people).filter(p=>p.location==='bunker' && p.alive); }

function applySegment1(state,choice){
  if(choice==='A'||choice==='B') state.leader='player';
  else state.leader='daniel';
  state.people.player.role=state.leader==='player'?'leader':'non_leader';
  state.people.daniel.leadershipRole=state.leader==='daniel'?'leader':'supporting_member';
  if(choice==='B') state.leadershipEvidence.push('group_approval');
  if(choice==='D') state.leadershipEvidence.push('competence_selection');
}
function applySegment2(state,choice){
  state.bunker.generator='temporary';
  state.bunker.power='limited';
  if(choice==='B') setFlag(state,'marcus_has_technical_authority');
  if(choice==='C') setFlag(state,'vulnerable_survivors_relocated');
  if(choice==='D') state.unityEvidence.push('collective_crisis_response');
  if(choice==='A') state.leadershipEvidence.push('protocol_followed');
}
function applySegment3(state,choice){
  if(choice==='A'){setFlag(state,'sanction_issued');}
  if(choice==='B') setFlag(state,'second_chance_granted');
  if(choice==='C') state.unityEvidence.push('collective_rule_review');
  if(choice==='D'){setFlag(state,'rule_violation_unaddressed');state.leadershipEvidence.push('discipline_questioned');}
}
function applySegment4(state,choice){
  setFlag(state,'medicine_decision',choice);
  if(choice==='A') setFlag(state,'elena_medical_authority');
  // Elena retains final medical safety authority in every branch.
  setFlag(state,'medical_safety_checked');
}
function setCharacterCondition(state,id,patch,segment=state.currentSegment){
  const person=state.people[id];
  if(!person) throw new Error(`Unknown character/person: ${id}`);
  const allowed=new Set(['alive','location','health','trust','relationship','travelEligible']);
  for(const [key,value] of Object.entries(patch)){
    if(!allowed.has(key)) throw new Error(`Unsupported character field: ${key}`);
    person[key]=value;
  }
  if(!person.alive && person.location==='evacuated') throw new Error('A deceased person cannot be recorded as evacuated');
  record(state,'character_condition_changed',segment,{id,patch});
  return state;
}
function setBunkerSystem(state,system,status,segment=state.currentSegment){
  const allowed={generator:['temporary','repaired','backup_active','failed'],power:['stable','limited','critical'],ventilation:['functional','impaired','failed'],water:['functional','impaired','failed'],structure:['stable','damaged','critical','failed']};
  if(!allowed[system]||!allowed[system].includes(status)) throw new Error('Invalid bunker system status');
  state.bunker[system]=status;
  record(state,'bunker_system_changed',segment,{system,status});
  return state;
}
function acceptVictor(state,supervised=false){
  state.victorAccepted=true; state.initialPopulation=31;
  state.people.victor.location='bunker';
  state.people.victor.trust=supervised?'low':'neutral';
  setFlag(state,'victor_accepted'); if(supervised)setFlag(state,'victor_supervised');
}
function applySegment5(state,choice){
  if(choice==='A') acceptVictor(state,false);
  if(choice==='C') acceptVictor(state,true);
  if(choice==='B'){state.people.victor.location='outside';setFlag(state,'victor_rejected');}
  if(choice==='D'){
    setFlag(state,'victor_disclosure_revealed');
    const policy=state.config.victorDisclosurePolicy;
    const accepted = policy==='accepted_if_leadership_accepted_or_group_united'
      // Ditolak hanya jika mandat awal tidak sah (S1-A/C) DAN ada konflik disiplin (S3-A/D).
      ? ['B','D'].includes(state.choices[1]) || !['A','D'].includes(state.choices[3])
      : policy==='always_accept';
    if(accepted) acceptVictor(state,true);
    else {state.people.victor.location='outside';setFlag(state,'victor_rejected');}
  }
}
function applySegment6(state,choice){
  if(choice==='A'){
    setFlag(state,'marcus_repair_attempted');
    if(aliveAndHere(state.people.marcus) && state.bunker.repairable) state.bunker.generator='repaired';
    else state.bunker.generator='failed';
  }
  if(choice==='B') state.bunker.power='limited';
  if(choice==='C') state.bunker.generator=state.bunker.backupAvailable?'backup_active':'failed';
  if(choice==='D') state.bunker.power='limited';
  if(state.bunker.generator==='failed') state.bunker.power='critical';
}
function applySegment7(state,choice){
  if(choice==='A'){setFlag(state,'daniel_history_public');state.leadershipEvidence.push('history_disclosed');}
  if(choice==='B') setFlag(state,'daniel_history_under_review');
  if(choice==='C'){setFlag(state,'daniel_confronted');state.leadershipEvidence.push('leadership_challenged');}
  if(choice==='D') setFlag(state,'daniel_history_withheld');
  // A sustained power crisis plus confrontation compromises the bunker structure.
  if(state.choices[6]==='D' && choice==='C'){
    state.bunker.power='critical';state.bunker.ventilation='failed';state.bunker.structure='damaged';
    record(state,'critical_bunker_failure',7,{cause:'power_rationing_left_ventilation_failure_unaddressed_during_the_confrontation'});
  }
}
function applySegment8(state,choice){
  if(choice==='A'){state.communication.replySent=true;}
  if(choice==='B'){state.communication.verified=true;}
  if(choice==='C'){state.communication.coordinatesSent=true;}
  if(choice==='D'){state.communication.delayed=true;}
  // The first vehicle reaches the bunker, but a delayed transmission leaves its onward route unverified.
  state.communication.rescueConfirmed=true;
  if(choice==='D'){
    state.transport.firstVehicleSafe=false;
    state.transport.firstVehicleLostContact=true;
    setFlag(state,'first_convoy_lost_contact');
    record(state,'first_convoy_route_unverified',8);
  }
  // Coordinates also establish a reachable protected maintenance refuge for those left behind.
  if(choice==='C'){
    state.refuge.available=true;
    if(!state.victorAccepted && state.people.victor.location==='outside'){
      state.people.victor.location='safe_refuge';
      record(state,'victor_confirmed_safe',8);
    }
  }
}

function seededRandom(state){
  state.rngSeed=(Math.imul(state.rngSeed,1664525)+1013904223)>>>0;
  return state.rngSeed/4294967296;
}
function shuffle(state,arr){
  const a=[...arr];
  for(let i=a.length-1;i>0;i--){const j=Math.floor(seededRandom(state)*(i+1));[a[i],a[j]]=[a[j],a[i]];}
  return a;
}
function eligibleForTravel(state){
  return currentResidents(state).filter(p=>p.travelEligible && !p.selectedFirst && !p.selectedSecond);
}
function priorityValue(p,choice){
  if(choice==='A') return p.vulnerable?0:1;
  if(choice==='C') return p.essentialSkill?0:1;
  if(choice==='D') return p.health==='healthy'?0:1;
  return 0;
}
function selectVehicle(state,choice,capacity,excludedIds=[]){
  const eligible=eligibleForTravel(state).filter(p=>!excludedIds.includes(p.id));
  const prioritized=choice==='B'?shuffle(state,eligible):eligible.sort((a,b)=>priorityValue(a,choice)-priorityValue(b,choice));
  const groups=[];
  if(choice!=='B'){
    const priority=prioritized.filter(p=>priorityValue(p,choice)===0);
    const rest=prioritized.filter(p=>priorityValue(p,choice)!==0);
    groups.push(shuffle(state,priority),shuffle(state,rest));
  } else groups.push(shuffle(state,prioritized));
  const selected=[];
  for(const group of groups){for(const p of group){if(selected.length>=capacity)break;selected.push(p);}}
  return selected;
}
function applySegment9(state,choice){
  const excluded=[];
  if(aliveAndHere(state.people.player)) excluded.push('player');
  if(aliveAndHere(state.people.maya)) excluded.push('maya');
  const selected=selectVehicle(state,choice,20,excluded);
  for(const p of selected){p.selectedFirst=true;p.location=state.transport.firstVehicleSafe?'evacuated':'in_transit';}
  state.firstVehicleManifest=selected.map(p=>p.id);
  state.firstVehicleDeparted=true;
  setFlag(state,'first_vehicle_departed');
}
function resolveSecondVehicle(state,choice){
  const eligible=eligibleForTravel(state);
  let selected=[];
  if(choice==='B') {
    // Lottery is among every eligible person, including the player and Maya.
    selected=shuffle(state,eligible).slice(0,9);
  } else {
    let stayId=null;
    if(choice==='A' || choice==='C') stayId=eligible.some(p=>p.id==='maya')?'maya':null;
    if(choice==='D') stayId=eligible.some(p=>p.id==='player')?'player':null;

    // First honor an explicitly established volunteer/consensus candidate.
    const requiredStayCount=Math.max(0,eligible.length-9);
    const selectedStayIds=[];
    if(stayId) selectedStayIds.push(stayId);
    if(requiredStayCount>selectedStayIds.length){
      // S10-D: pemain menggantikan Maya, jadi Maya tidak ikut undian orang kedua.
      const candidates=eligible.filter(p=>p.id!==stayId && !(choice==='D' && p.id==='maya'));
      const explicit=state.flags.additionalStayCandidate;
      if(explicit && candidates.some(p=>p.id===explicit)) selectedStayIds.push(explicit);
      else {
        if(choice==='C') record(state,'group_decision_deadlock',10);
        const fallback=shuffle(state,candidates)[0];
        if(fallback){selectedStayIds.push(fallback.id);record(state,'second_stayer_selected_by_lottery',10,{id:fallback.id});}
      }
    }
    for(const id of selectedStayIds){
      const p=state.people[id];
      p.travelEligible=false;
      if(id==='maya') setFlag(state,'maya_stays_voluntarily');
      if(id==='player') setFlag(state,'player_left_behind');
    }
    const remainingCandidates=eligible.filter(p=>!selectedStayIds.includes(p.id));
    selected=shuffle(state,remainingCandidates).slice(0,9);
  }
  for(const p of selected){p.selectedSecond=true;p.location='evacuated';}
  state.secondVehicleManifest=selected.map(p=>p.id);
  state.secondVehicleDeparted=true;
  const remaining=currentResidents(state);
  if(deriveBunker(state)==='Uninhabitable' && state.refuge.available){
    for(const p of remaining){p.location='refuge';state.refuge.occupants.push(p.id);}
    record(state,'left_behind_relocated_to_protected_refuge',10,{occupants:state.refuge.occupants.slice()});
  }
  state.leftBehind=remaining.map(p=>p.id);
  setFlag(state,'second_vehicle_departed');
}
function applySegment10(state,choice){
  if(choice==='A' && aliveAndHere(state.people.maya)) setFlag(state,'maya_volunteers');
  if(choice==='C' && aliveAndHere(state.people.maya)) setFlag(state,'maya_voluntary_consent_confirmed');
  if(choice==='D') setFlag(state,'player_volunteers_to_stay');
  resolveSecondVehicle(state,choice);
}

function applyEffects(state,segment,choice){
  if(segment===1)applySegment1(state,choice);
  if(segment===2)applySegment2(state,choice);
  if(segment===3)applySegment3(state,choice);
  if(segment===4)applySegment4(state,choice);
  if(segment===5)applySegment5(state,choice);
  if(segment===6)applySegment6(state,choice);
  if(segment===7)applySegment7(state,choice);
  if(segment===8)applySegment8(state,choice);
  if(segment===9)applySegment9(state,choice);
  if(segment===10)applySegment10(state,choice);
}

function validateState(state){
  const errors=[];
  if(state.firstVehicleManifest.length>20)errors.push('First vehicle over capacity');
  if(state.secondVehicleManifest.length>9)errors.push('Second vehicle over capacity');
  const ids=[...state.firstVehicleManifest,...state.secondVehicleManifest];
  if(new Set(ids).size!==ids.length)errors.push('Duplicate passenger');
  for(const id of ids){const p=state.people[id];if(!p||!p.alive)errors.push(`Invalid/deceased passenger ${id}`);}
  if(state.people.victor.location==='bunker'&&!state.victorAccepted)errors.push('Victor inside without acceptance');
  if(state.firstVehicleManifest.includes('player')||state.firstVehicleManifest.includes('maya'))errors.push('Player/Maya incorrectly placed on first vehicle');
  if(!state.transport.firstVehicleSafe && state.firstVehicleManifest.some(id=>state.people[id].location!=='in_transit'))errors.push('Unconfirmed first-convoy passengers must remain in transit');
  if(state.transport.firstVehicleSafe && state.firstVehicleManifest.some(id=>state.people[id].location!=='evacuated'))errors.push('Confirmed first-convoy passengers must be evacuated');
  if(state.secondVehicleManifest.some(id=>state.people[id].location!=='evacuated'))errors.push('Second-vehicle passengers must be evacuated');
  for(const p of Object.values(state.people)){
    if(!p.alive && p.location==='evacuated')errors.push(`Deceased character evacuated: ${p.id}`);
  }
  return {valid:errors.length===0,errors};
}

function deriveLeadership(state){
  if(has(state,'leadership_rejected'))return 'Rejected';
  if(has(state,'leadership_questioned'))return 'Questioned';
  if(has(state,'leadership_accepted'))return 'Accepted';
  const c=state.choices;
  // Rejection requires the player to self-appoint, reject Victor, and then face Daniel's confrontation.
  const rejected=!!state.flags.victor_rejected; // S5-B atau penolakan lewat S5-D
  if(c[1]==='A' && c[3]!=='C' && rejected && c[7]==='C')return 'Rejected';
  if(c[1]==='A' || c[1]==='C')return 'Questioned';
  if(c[1]==='B' || c[1]==='D')return 'Accepted';
  return 'Questioned';
}
function deriveUnity(state){
  if(has(state,'unity_hostile'))return 'Hostile';
  if(has(state,'unity_divided'))return 'Divided';
  if(has(state,'unity_united'))return 'United';
  const c=state.choices;
  const rejected=!!state.flags.victor_rejected;
  if(c[3]==='D' && rejected && c[7]==='C')return 'Hostile';
  if((c[3]==='A' && rejected) || (c[3]==='A' && c[7]==='C') || (c[4]==='C' && rejected))return 'Divided';
  return 'United';
}
function deriveBunker(state){
  const b=state.bunker;
  if(b.ventilation==='failed'||b.water==='failed'||b.structure==='critical'||b.structure==='failed')return 'Uninhabitable';
  if(b.generator==='temporary'||b.generator==='backup_active'||b.generator==='failed'||b.power==='critical'||b.ventilation==='impaired'||b.water==='impaired'||b.structure==='damaged')return 'Damaged';
  return 'Habitable';
}
function deriveEvacuation(state){
  const populationIds=Object.values(state.people).filter(p=>p.id!=='victor'||state.victorAccepted).map(p=>p.id);
  const safe=new Set();
  if(state.transport.firstVehicleSafe)for(const id of state.firstVehicleManifest)safe.add(id);
  if(state.transport.secondVehicleSafe)for(const id of state.secondVehicleManifest)safe.add(id);
  const bunker=deriveBunker(state);
  for(const p of Object.values(state.people)){
    if(p.alive && p.location==='bunker' && bunker!=='Uninhabitable')safe.add(p.id);
    if(p.alive && p.location==='refuge' && state.refuge.available)safe.add(p.id);
    if(p.id==='victor' && p.location==='safe_refuge')safe.add(p.id);
  }
  const countedSafe=populationIds.filter(id=>safe.has(id)).length;
  const notSaved=state.initialPopulation-countedSafe;
  const unresolvedVictor=!state.victorAccepted && state.people.victor.location==='outside' && !has(state,'victor_confirmed_safe');
  if(notSaved>state.initialPopulation/2)return 'Majority Not Saved';
  if(notSaved===0 && !unresolvedVictor)return 'All Safe';
  return 'Some Safe';
}
function deriveFinalState(state){
  return {
    leadership:deriveLeadership(state),
    unity:deriveUnity(state),
    evacuation:deriveEvacuation(state),
    bunker:deriveBunker(state)
  };
}
function resolveEnding(actual){
  const vector=e=>[
    actual.leadership!==e.leadership,
    actual.unity!==e.unity,
    actual.evacuation!==e.evacuation,
    actual.bunker!==e.bunker
  ];
  const compare=(a,b)=>{for(let i=0;i<a.length;i++){if(a[i]!==b[i])return Number(a[i])-Number(b[i]);}return 0;};
  const ranked=ENDINGS.map(e=>({ending:e, mismatch:vector(e)})).sort((a,b)=>compare(a.mismatch,b.mismatch)||a.ending.id.localeCompare(b.ending.id));
  return {...ranked[0].ending, exact:ranked[0].mismatch.every(x=>!x), actualState:actual};
}
function processChoice(state,segment,choice){
  if(segment!==state.currentSegment)throw new Error('Invalid segment order');
  if(!TRANSITIONS[segment]||!TRANSITIONS[segment][choice])throw new Error('Invalid choice');
  if(state.choices[segment])throw new Error('Segment already completed');
  if(segment===9&&!state.communication.rescueConfirmed)throw new Error('Rescue arrival not confirmed');
  if(segment===10&&!state.firstVehicleDeparted)throw new Error('First vehicle has not departed');
  state.choices[segment]=choice;
  for(const id of TRANSITIONS[segment][choice])record(state,id,segment);
  applyEffects(state,segment,choice);
  if(segment===7){
    const leadership=deriveLeadership(state).toLowerCase();
    const unity=deriveUnity(state).toLowerCase();
    if(!state.events.some(e=>e.id.startsWith('leadership_') && ['leadership_accepted','leadership_questioned','leadership_rejected'].includes(e.id)))record(state,`leadership_${leadership}`,7);
    if(!state.events.some(e=>['unity_united','unity_divided','unity_hostile'].includes(e.id)))record(state,`unity_${unity}`,7);
  }
  const check=validateState(state);
  if(!check.valid)throw new Error(check.errors.join('; '));
  state.currentSegment++;
  return state;
}
function runPath(path,options={}){
  if(!Array.isArray(path)||path.length!==10)throw new Error('Path must contain exactly 10 choices');
  let state=createInitialState(options);
  for(let i=0;i<10;i++)processChoice(state,i+1,path[i]);
  const actual=deriveFinalState(state);
  const ending=resolveEnding(actual);
  return {state,actual,ending,validation:validateState(state)};
}

const _exports={ENDINGS,TRANSITIONS,createInitialState,processChoice,runPath,deriveFinalState,resolveEnding,validateState,recordNarrativeFact,setCharacterCondition,setBunkerSystem};
if(typeof module!=='undefined'&&module.exports){module.exports=_exports;}
if(typeof window!=='undefined'){window.LastShelterEngine=_exports;}
