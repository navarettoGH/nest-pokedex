import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Pokemon } from '../pokemon/entities/pokemon.entity.js';
import { PokeResponse } from './interfaces/poke-response.interface.js';
import { AxiosAdapter } from '../common/adapters/axios.adapter.js';

@Injectable()
export class SeedService {


  constructor(
    @InjectModel( Pokemon.name )
    private readonly pokemonModel: Model<Pokemon>,

    private readonly http: AxiosAdapter,
  ){}

  async executeSeed(){

    await this.pokemonModel.deleteMany({}); // delete * from pokemons;
    
    const data = await this.http.get<PokeResponse>('https://pokeapi.co/api/v2/pokemon?limit=650');

    // const insertPromisesArray: any = [];
    const pokemonToInsert: { name: string, no: number}[] = [];

    //INSERCION MASIVA
    data.results.forEach(async ({name, url}) =>{

      const segments = url.split('/');
      const no:number = +segments[ segments.length - 2 ];

      //Insercion individual
      // const pokemon = await this.pokemonModel.create( {name, no} );

      //Insercion masiva 1° forma.
      // insertPromisesArray.push(
      //   this.pokemonModel.create({name, no})
      // );

      //Insercion masiva 2° forma (mas eficiente)
      pokemonToInsert.push({name, no}); // [{ name: bulbasaur, no: 1 }]

    });

    //Insercion 1° forma
    //await Promise.all( insertPromisesArray );

    //Insercion 2° Forma
    await this.pokemonModel.insertMany(pokemonToInsert);

    return 'Seed Executed';
  }
}
