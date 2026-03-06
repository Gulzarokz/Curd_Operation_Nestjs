import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()

export class profile {
    @Prop()
    age: number;

    @Prop()
    qulification: string;
}

const profileSchema = SchemaFactory.createForClass(profile);
export { profileSchema }