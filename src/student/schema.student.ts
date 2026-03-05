import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

export type StudentDocument = students & Document;

@Schema({
    timestamps: true
})

export class students {
    @Prop({ required: true })
    name: string;

    @Prop({ required: true })
    age: number;

    @Prop()
    email?: string;
}

export const studentSchema = SchemaFactory.createForClass(students);