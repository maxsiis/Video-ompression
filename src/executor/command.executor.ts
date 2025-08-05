import { ChildProcessWithoutNullStreams } from "child_process";
import { IStreamLogger } from "../core/handlers/stream-logger.interface";
import { ICommandExex } from "./command.types";


export abstract class CommandExecutor<Input>{
    constructor(private logger:IStreamLogger){}

    public async execute(){
        const input = await this.prompt();
        const command = this.build(input);
        const stream = this.spawn(command);
        this.processStream(stream,this.logger)
    }

    protected abstract prompt():Promise<Input>
    protected abstract build(input : Input):ICommandExex
    protected abstract spawn(command:ICommandExex):ChildProcessWithoutNullStreams
    protected abstract processStream(stream:ChildProcessWithoutNullStreams,logger:IStreamLogger):void
}