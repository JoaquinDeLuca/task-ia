import { IsBoolean, IsNumber, IsString } from "class-validator";

export class Task {

    @IsNumber()
    id: number;

    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsBoolean()
    completed: boolean;
}
