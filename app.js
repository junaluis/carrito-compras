const { createApp } = Vue;

createApp({
  data() {
    return {
      productos: [
        { nombre: "Audífono", precio: 30000, stock: 3, img: "img/Audifono.jpeg"},
        { nombre: "Mouse", precio: 20000, stock: 5, img: "img/Mouse.jpg"},
        { nombre: "Teclado", precio: 15000, stock: 10, img: "img/Teclado.jpg"},
        { nombre: "Gabinete", precio: 35000, stock: 4, img: "img/Gabinete.jpeg"},
        { nombre: "Pantalla", precio: 175000, stock: 3, img: "img/Pantalla.jpeg"},
        { nombre: "Silla", precio: 150000, stock: 2, img: "img/Silla.jpg"}
      ],
      carrito: []
    };
  },
  computed: {
    total() {
      return this.carrito.reduce((acc, p) => acc + (p.precio * p.cantidad), 0);
    }
  },
  methods: {
    agregarAlCarrito(prod) {
      let item = this.carrito.find(p => p.nombre === prod.nombre);
      if (item) {
        if (item.cantidad < prod.stock) {
          item.cantidad++;
        } else {
          alert(` No hay más unidades disponibles de ${prod.nombre}`);
        }
      } else {
        this.carrito.push({ ...prod, cantidad: 1 });
      }
    },
    removerDelCarrito(item) {
      this.carrito = this.carrito.filter(p => p !== item);
    }
  }
}).mount("#app");