import { Component, OnInit, ViewChild } from '@angular/core';
import { LugarService } from '../../../services/lugar.service';
import { ActivatedRoute, Router } from '@angular/router';
import { SweetAlertService } from '../../../services/sweet-alert.service';
import Swal from 'sweetalert2';
import { LugarDTO } from '../../../models/lugar.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CargaExcel } from '../../../models/cargaexcel';

@Component({
  selector: 'app-listar-municipios',
  standalone: false,
  templateUrl: './listar-municipios.component.html',
  styleUrl: './listar-municipios.component.css'
})
export class ListarMunicipiosComponent implements OnInit {

  departamento!: string;
  departamentos: LugarDTO[] = [];
  data: any[] = [];
  selectedFile: File | undefined;
  cargarform: FormGroup = new FormGroup({});
  carga: CargaExcel | undefined;

  constructor(private lugarService: LugarService,
              private alarma: SweetAlertService
  ) {

  }

    municipio = new MatTableDataSource<LugarDTO>();
    @ViewChild(MatPaginator) paginator!: MatPaginator;
    @ViewChild('MatPaginatormunicipio') MatPaginatormunicipio: MatPaginator | null = null;

      displayedColumnsMunicipio: string[] = ['codigo', 'descripcion'];

  ngOnInit(): void {

     this.cargarform = new FormGroup({
      archivo: new FormControl(this.carga?.archivo, Validators.required),
    });

    this.listarDepartamentos();

  }

  listarDepartamentos() {
    this.lugarService.ListarDepartamentos().subscribe((res) => {
      this.departamentos = res;
    });
  }

    onFileSelected(event: any): void {

    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.cargarform.get('archivo')?.setValue(file); // Set the file value in the form control
      this.cargarform.get('archivo')?.updateValueAndValidity(); // Update the form control's validity
    }
  }

  buscar() {

    this.municipio.data = [];
    var departamentoid = this.departamento;

    this.lugarService.ListarMunicipios(departamentoid).subscribe((ResultData) => {
          if(ResultData.length > 0)
          {
          ResultData.map((resultado) =>{


            this.municipio.data.push(resultado)
            this.municipio.paginator = this.paginator;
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

  cargar(){

  }

}
