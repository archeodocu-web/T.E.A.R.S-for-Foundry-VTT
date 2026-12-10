import HowToBeAHeroActorBase from "./actor-base.mjs";

/** Lightweight T.E.A.R.S. NPC data. These values are GM-authored, not rulebook stat blocks. */
export default class HowToBeAHeroNPC extends HowToBeAHeroActorBase {
  static defineSchema() {
    const fields = foundry.data.fields;
    const schema = super.defineSchema();
    schema.npc = new fields.SchemaField({
      level: new fields.NumberField({required:true, initial:1, min:1, max:5, integer:true}),
      archetype: new fields.StringField({required:true, initial:"Trauernder", blank:false}),
      meleeDamage: new fields.StringField({required:true, initial:"1W6", blank:true}),
      rangedDamage: new fields.StringField({required:true, initial:"1W6", blank:true}),
      specialName: new fields.StringField({required:true, initial:"", blank:true}),
      specialDescription: new fields.StringField({required:true, initial:"", blank:true}),
      movement: new fields.StringField({required:true, initial:"Normal", blank:true}),
      notes: new fields.StringField({required:true, initial:"", blank:true})
    });
    return schema;
  }
}
