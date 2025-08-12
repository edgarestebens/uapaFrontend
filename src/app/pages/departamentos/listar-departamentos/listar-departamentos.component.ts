import { Component, OnInit, ViewChild } from '@angular/core';
import { LugarService } from '../../../services/lugar.service';
import { Router } from '@angular/router';
import { SweetAlertService } from '../../../services/sweet-alert.service';
import { MatPaginator, MatPaginatorIntl } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import Swal from 'sweetalert2';
import { LugarDTO } from '../../../models/lugar.model';

@Component({
  selector: 'app-listar-departamentos',
  standalone: false,
  templateUrl: './listar-departamentos.component.html',
  styleUrl: './listar-departamentos.component.css'
})
export class ListarDepartamentosComponent implements OnInit{

  constructor(private departamentosService: LugarService,
              private alarma: SweetAlertService,
              private paginatorIntl: MatPaginatorIntl,
  ){}

    departamento = new MatTableDataSource<LugarDTO>();
    @ViewChild(MatPaginator) paginator!: MatPaginator;
    @ViewChild('MatPaginatordepartamento') MatPaginatorperiodo: MatPaginator | null = null;

      displayedColumnsDepartamento: string[] = ['codigo', 'descripcion'];


   async ngOnInit(){
     this.customizePaginator();
      Swal.fire({
      title: 'Espere por favor, cargando información',
      allowOutsideClick:false,
      didOpen: () => {
        Swal.showLoading()
      }
    });

     this.listardepartamentos();
   }

   async listardepartamentos(){

    this.departamentosService.ListarDepartamentos().subscribe((ResultData) => {
      if(ResultData.length > 0)
      {
      ResultData.map((resultado) =>{

        console.log(resultado);

        this.departamento.data.push(resultado)
        this.departamento.paginator = this.paginator;
        Swal.close()
      })
      }else{
        Swal.close();
      }
    },  (error: any)  => {
      console.log(error);
      Swal.close();
      this.alarma.showError(error.error.message);

    });


   }

   customizePaginator() {
    this.paginatorIntl.itemsPerPageLabel = 'Elementos por página';
    this.paginatorIntl.nextPageLabel = 'Siguiente página';
    this.paginatorIntl.previousPageLabel = 'Página anterior';
    this.paginatorIntl.firstPageLabel = 'Primera página';
    this.paginatorIntl.lastPageLabel = 'Última página';
    this.paginatorIntl.getRangeLabel = (page: number, pageSize: number, length: number) => {
      if (length === 0 || pageSize === 0) {
        return `0 de ${length}`;
      }
      const startIndex = page * pageSize;
      const endIndex = startIndex < length ?
        Math.min(startIndex + pageSize, length) :
        startIndex + pageSize;
      return `${startIndex + 1} - ${endIndex} de ${length}`;
    };
  }


}
