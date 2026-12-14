import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,J as l,K as u,L as d,M as f,N as p,O as m,P as h,Q as g,R as _,S as v,T as y,U as b,V as x,W as S,X as C,Y as ee,Z as w,_ as T,a as te,b as E,c as D,d as ne,et as re,f as ie,h as ae,i as oe,it as O,j as se,k as ce,l as le,m as ue,n as de,nt as fe,o as pe,p as k,q as A,r as me,rt as j,s as he,t as ge,tt as _e,u as ve,v as ye,w as be,x as xe,y as Se,z as Ce}from"./cardTextures-DF6wnAbU.js";var we=(e,t=document)=>[...t.querySelectorAll(e)],Te=matchMedia(`(hover: hover) and (pointer: fine)`).matches;function Ee(e=`.magnet`,{padding:t=60,strength:n=.28}={}){Te&&we(e).forEach(e=>{let r=O.quickTo(e,`x`,{duration:.6,ease:`elastic.out(1, 0.4)`}),i=O.quickTo(e,`y`,{duration:.6,ease:`elastic.out(1, 0.4)`});window.addEventListener(`pointermove`,a=>{let o=e.getBoundingClientRect(),s=o.left+o.width/2,c=o.top+o.height/2,l=Math.abs(a.clientX-s)<o.width/2+t&&Math.abs(a.clientY-c)<o.height/2+t;r(l?(a.clientX-s)*n:0),i(l?(a.clientY-c)*n:0)})})}var De=class e extends v{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,a=n.color===void 0?new k(8355711):new k(n.color),o=n.textureWidth||512,s=n.textureHeight||512,c=n.clipBias||0,d=n.shader||e.ReflectorShader,f=n.multisample===void 0?4:n.multisample,p=new i,m=new l,h=new l,g=new l,v=new xe,y=new l(0,0,-1),b=new ee,x=new l,S=new l,w=new ee,T=new xe,te=new C(o,s,{samples:f,type:E}),D=new _({name:d.name===void 0?`unspecified`:d.name,uniforms:u.clone(d.uniforms),fragmentShader:d.fragmentShader,vertexShader:d.vertexShader});D.uniforms.tDiffuse.value=te.texture,D.uniforms.color.value=a,D.uniforms.textureMatrix.value=T,this.material=D,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(h.setFromMatrixPosition(r.matrixWorld),g.setFromMatrixPosition(n.matrixWorld),v.extractRotation(r.matrixWorld),m.set(0,0,1),m.applyMatrix4(v),x.subVectors(h,g),x.dot(m)>0&&this.forceUpdate===!1)return;x.reflect(m).negate(),x.add(h),v.extractRotation(n.matrixWorld),y.set(0,0,-1),y.applyMatrix4(v),y.add(g),S.subVectors(h,y),S.reflect(m).negate(),S.add(h),i.position.copy(x),i.up.set(0,1,0),i.up.applyMatrix4(v),i.up.reflect(m),i.lookAt(S),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(i.projectionMatrix),T.multiply(i.matrixWorldInverse),T.multiply(r.matrixWorld),p.setFromNormalAndCoplanarPoint(m,h),p.applyMatrix4(i.matrixWorldInverse),b.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(w.x=(Math.sign(b.x)+a.elements[8])/a.elements[0],w.y=(Math.sign(b.y)+a.elements[9])/a.elements[5],w.z=-n.far,w.w=1):(w.x=(Math.sign(b.x)+a.elements[8])/a.elements[0],w.y=(Math.sign(b.y)+a.elements[9])/a.elements[5],w.z=-1,w.w=(1+a.elements[10])/a.elements[14]),b.multiplyScalar(2/b.dot(w)),a.elements[2]=b.x,a.elements[6]=b.y,i.isOrthographicCamera?(a.elements[10]=b.z-c,a.elements[14]=b.w-1):(a.elements[10]=b.z+1-c,a.elements[14]=b.w),r.visible=!1;let o=e.getRenderTarget(),s=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(te),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=s,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let u=n.viewport;u!==void 0&&e.state.viewport(u),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return te},this.dispose=function(){te.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};De.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Oe={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},M=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ke=new y(-1,1,1,-1,0,1),Ae=new class extends le{constructor(){super(),this.setAttribute(`position`,new T([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new T([0,2,0,0,2,0],2))}},je=class{constructor(e){this._mesh=new v(Ae,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ke)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},N=class extends M{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof _?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=u.clone(e.uniforms),this.material=new _({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new je(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},P=class extends M{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Me=class extends M{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ne=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new A);this._width=n.width,this._height=n.height,t=new C(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:E}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new N(Oe),this.copyPass.material.blending=0,this.timer=new S}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}P!==void 0&&(r instanceof P?n=!0:r instanceof Me&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new A);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Pe=class extends M{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new k}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Fe={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new k(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Ie=class e extends M{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e===void 0?new A(256,256):new A(e.x,e.y),this.clearColor=new k(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new C(a,o,{type:E,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new C(a,o,{type:E,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new C(a,o,{type:E,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),o=Math.round(o/2)}let s=Fe;this.highPassUniforms=u.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new A(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new l(1,1,1),new l(1,1,1),new l(1,1,1),new l(1,1,1),new l(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=u.clone(Oe.uniforms),this.blendMaterial=new _({uniforms:this.copyUniforms,vertexShader:Oe.vertexShader,fragmentShader:Oe.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new k,this._oldClearAlpha=1,this._basic=new r,this._fsQuad=new je(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new A(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new _({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new A(.5,.5)},direction:{value:new A(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new _({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ie.BlurDirectionX=new A(1,0),Ie.BlurDirectionY=new A(0,1);var Le={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Re=class extends M{constructor(){super(),this.isOutputPass=!0,this.uniforms=u.clone(Le.uniforms),this.material=new f({name:Le.name,uniforms:this.uniforms,vertexShader:Le.vertexShader,fragmentShader:Le.fragmentShader}),this._fsQuad=new je(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ue.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},F=Math.PI*2,ze=1.6,I=2.3,Be=.09,Ve=new k(`#d6fc31`),He=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ue=e=>e*e*e*(e*(e*6-15)+10),L=(e,t,n)=>e+(t-e)*n,We=`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,Ge=`
  uniform float uTilt; uniform float uTime; uniform float uAmount; varying vec2 vUv;
  void main(){
    float band = sin((vUv.x * 1.3 + vUv.y * 0.9 + uTilt * 1.6) * 6.2831 * 0.7 + uTime * 0.25);
    vec3 rainbow = 0.5 + 0.5 * cos(6.2831 * (vec3(0.0, 0.33, 0.67) + vUv.y * 0.5 + uTilt * 0.8));
    float a = smoothstep(0.55, 1.0, band) * 0.28 * uAmount;
    gl_FragColor = vec4(rainbow * a, a);
  }`;function Ke(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=n.createRadialGradient(128,128,0,128,128,128);e.forEach(([e,t])=>r.addColorStop(e,t)),n.fillStyle=r,n.fillRect(0,0,256,256);let i=new ve(t);return i.colorSpace=o,i}async function qe(e,i){let u=window.innerWidth<760,f=new pe({canvas:e,antialias:!0,powerPreference:`high-performance`});f.setPixelRatio(Math.min(window.devicePixelRatio,u?1.5:1.75)),f.toneMapping=7,f.toneMappingExposure=1.05;let g=new d;g.background=new k(`#050507`),g.fog=new ye(`#050507`,14,34),g.environment=new te(f).fromScene(new me,.04).texture,g.environmentIntensity=.55;let y=new a(36,1,.1,100);new l;let S=new De(new ie(30,64),{clipBias:.003,textureWidth:window.innerWidth*f.getPixelRatio()/2,textureHeight:window.innerHeight*f.getPixelRatio()/2,color:7039864});S.rotation.x=-Math.PI/2,g.add(S);let C=new v(new ie(30,64),new r({map:Ke([[0,`rgba(5,5,7,0.55)`],[.18,`rgba(5,5,7,0.72)`],[.45,`rgba(5,5,7,0.96)`],[1,`rgba(5,5,7,1)`]]),transparent:!0,depthWrite:!1}));C.rotation.x=-Math.PI/2,C.position.y=.003,g.add(C);let ee=new Se;[4.4,5.2,6.4].forEach((e,t)=>{let n=new v(new h(e-.012,e+.012,160),new r({color:t===0?Ve:`#ffffff`,transparent:!0,opacity:t===0?.5:.12,toneMapped:!1}));n.rotation.x=-Math.PI/2,n.position.y=.006,ee.add(n)}),g.add(ee),g.add(new he(`#ffffff`,.25));let w=new n(`#ffffff`,60,30,Math.PI/5,.6,1.5);w.position.set(0,12,6),g.add(w,w.target);let T=new ce(`#d6fc31`,18,18,1.6),E=new ce(`#8b5cff`,22,18,1.6);g.add(T,E);let re=new _({transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{uColor:{value:new k(`#cfd3ff`)}},vertexShader:`varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vN = normalize(normalMatrix * normal); vec4 mv = modelViewMatrix * vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 uColor; varying float vY; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 2.0); float a = edge * smoothstep(0.0, 1.0, vY) * 0.09; gl_FragColor = vec4(uColor * a, a); }`}),O=[];[[-4.5,.25],[0,0],[4.5,-.25]].forEach(([e,t])=>{let n=new v(new ae(2.6,11,48,1,!0),re);n.position.set(e,5.5,-1.5),n.rotation.z=t,g.add(n),O.push(n)});let ue=u?500:1100,fe=new le,j=new Float32Array(ue*3);for(let e=0;e<ue;e++){let t=Math.sqrt(Math.random())*14,n=Math.random()*F;j.set([Math.sin(n)*t,Math.random()*9,Math.cos(n)*t],e*3)}fe.setAttribute(`position`,new D(j,3));let _e=Ke([[0,`rgba(255,255,255,1)`],[.3,`rgba(255,255,255,0.5)`],[1,`rgba(255,255,255,0)`]]),ve=new t(fe,new se({size:.05,map:_e,transparent:!0,depthWrite:!1,blending:2,opacity:.7,color:`#e9ecff`}));g.add(ve);let xe=new b,we=await Promise.all(i.map(e=>new Promise(t=>xe.load(`m/streetverse/characters/${e.id}.webp?v=3`,e=>{e.colorSpace=o,e.anisotropy=8,t(e)})))),Te=i.map(de),Ee=ge(),Oe=new oe(ze,I,Be,6,.08),M=new m(ze*.94,I*.955),ke=Ke([[0,`rgba(255,255,255,0.9)`],[.4,`rgba(255,255,255,0.25)`],[1,`rgba(255,255,255,0)`]]),Ae=(e,t)=>{let n=t.image.width/t.image.height,r=I*1.04,i=r*n;i>ze*1.12&&(i=ze*1.12,r=i/n),e.scale.set(i,r,1),e.position.set(0,-2.1965/2+r/2,.105)};function je(e,{mystery:t=!1}={}){let n=i[e],a=new Se,o=new v(Oe,new be({color:`#15151c`,metalness:.65,roughness:.16,clearcoat:1,clearcoatRoughness:.08,iridescence:1,iridescenceIOR:1.55,iridescenceThicknessRange:[200,900],envMapIntensity:1.8})),s=new v(M,new r({map:Te[e],toneMapped:!1}));s.position.z=.047;let c=new v(M,new _({vertexShader:We,fragmentShader:Ge,transparent:!0,depthWrite:!1,blending:2,uniforms:{uTilt:{value:0},uTime:{value:0},uAmount:{value:1}}}));c.position.z=.049;let l=new v(new m(1,1),new r({map:we[e],transparent:!0,alphaTest:.02,toneMapped:!1}));Ae(l,we[e]);let u=new v(M,new r({map:Ee,toneMapped:!1}));u.rotation.y=Math.PI,u.position.z=-.09/2-.002,a.add(o,s,c,l,u),t&&(s.visible=c.visible=l.visible=!1),[o,s,l,u].forEach(t=>t.userData.card=e);let d=new v(new m(2.6,2.6),new r({map:ke,color:n.accent,transparent:!0,opacity:.55,depthWrite:!1,blending:2,toneMapped:!1}));return d.rotation.x=-Math.PI/2,d.position.y=.01,g.add(a,d),{group:a,body:o,front:s,holo:c,char:l,backFace:u,pool:d,index:e}}let N=i.map((e,t)=>je(t)),P=je(0,{mystery:!0}),Me=(e,t)=>{e.index=t,e.front.material.map=Te[t],e.char.material.map=we[t],e.front.material.needsUpdate=e.char.material.needsUpdate=!0,Ae(e.char,we[t]),e.pool.material.color.set(i[t].accent),e.front.visible=e.holo.visible=e.char.visible=!0},Fe=[new l(-4.2,.5,2.2),new l(-1.6,1.4,.8),new l(1,2.4,-.6),new l(3.4,3.5,-2.2)],Le=new ne([new l(-6.5,.2,3.6),...Fe,new l(5.8,4.4,-4)]),qe=new Se,R=new v(new s(Le,200,.018,8),new r({color:Ve,transparent:!0,opacity:.9,toneMapped:!1}));qe.add(R);let z=Fe.map(e=>{let t=new v(new Ce(.11,24,16),new r({color:Ve,toneMapped:!1}));t.position.copy(e);let n=new x(new c({map:_e,color:Ve,transparent:!0,opacity:.7,depthWrite:!1,blending:2}));return n.scale.setScalar(.9),t.add(n),qe.add(t),t});g.add(qe);let B=new le,V=new Float32Array(1800),H=new Float32Array(1800);B.setAttribute(`position`,new D(V,3));let U=new t(B,new se({size:.09,map:_e,color:Ve,transparent:!0,depthWrite:!1,blending:2,opacity:0}));g.add(U);let W=0,Je=(e,t)=>{U.material.color.set(t);for(let t=0;t<600;t++){V.set([e.x,e.y,e.z],t*3);let n=Math.random()*F,r=Math.acos(2*Math.random()-1),i=2+Math.random()*5;H.set([Math.sin(r)*Math.cos(n)*i,Math.cos(r)*i+1.5,Math.sin(r)*Math.sin(n)*i],t*3)}W=1},G=new Ne(f);G.addPass(new Pe(g,y));let Ye=new Ie(new A(1,1),.5,.65,.82);G.addPass(Ye),G.addPass(new Re);let Xe=()=>{let e=window.innerWidth,t=window.innerHeight;f.setSize(e,t,!1),G.setSize(e,t),y.aspect=e/t,y.fov=e/t<.8?52:36,y.updateProjectionMatrix(),S.getRenderTarget().setSize(e*f.getPixelRatio()/2,t*f.getPixelRatio()/2)};Xe(),window.addEventListener(`resize`,Xe);let K=N.length,q=()=>window.innerWidth/window.innerHeight<.8,J=[(e,t)=>{let n=t.spin+e*F/K;return{x:Math.sin(n)*4.4,y:0,z:Math.cos(n)*4.4,ry:n,rx:0,sc:1,dim:1}},(e,t)=>{let n=He((e-t.focus)*F/K),r=Math.max(0,1-Math.abs(n)/(F/K));return{x:Math.sin(n)*5.2,y:r*.12,z:Math.cos(n)*5.2,ry:n,rx:0,sc:1+r*.12,dim:.28+r*.72}},(e,t)=>{let n=q()?2:4,r=e%n,a=Math.floor(e/n),o=Math.ceil(K/n),s=q()?1.6:2.05,c=q()?2.3:2.65;return{x:(r-(n-1)/2)*s,y:(o-1-a)*c,z:0,ry:t.pointer.x*.18,rx:t.pointer.y*.08,sc:q()?.78:.92,dim:!t.rarityHover||i[e].rarity===t.rarityHover?1:.3}},(e,t)=>{let n=t.time*.35+e*F/K;return{x:6.4+Math.sin(n)*1.4,y:.2+e*.55,z:-6+Math.cos(n)*1.4,ry:n,rx:0,sc:.5,dim:.6}},(e,t)=>{let n=t.time*.35+e*F/K;return{x:Math.sin(n)*3.3,y:.7+Math.sin(t.time*.8+e)*.25,z:Math.cos(n)*3.3-.4,ry:n+Math.PI/2,rx:0,sc:.42,dim:.8}},(e,t)=>{let n=t.spin+e*F/K;return{x:Math.sin(n)*4.4,y:0,z:Math.cos(n)*4.4,ry:n,rx:0,sc:1,dim:1}}],Y=[()=>q()?{p:[0,1.9,15],t:[0,1.15,0]}:{p:[-2.6,2,11.4],t:[-2.6,1.2,0]},()=>q()?{p:[0,1.9,13.4],t:[0,0.55,4]}:{p:[-2.3,1.75,10.9],t:[-2.3,1.5,4]},()=>q()?{p:[0,4.6,16],t:[0,4.8,0]}:{p:[0,3,12.6],t:[0,3,0]},e=>({p:[-2.2+e.road*4,2.1+e.road*1.4,8.6-e.road*.8],t:[-.4+e.road*2.4,1.4+e.road*1.6,-.6]}),()=>q()?{p:[0,2,9.5],t:[0,2.2,0]}:{p:[1.8,1.8,8],t:[1.8,1.6,0]},()=>({p:[0,3.4,q()?18:14],t:[0,.9,0]})],X=new l,Ze=e=>(X.copy(e).project(y),{x:(X.x*.5+.5)*window.innerWidth,y:(-X.y*.5+.5)*window.innerHeight,behind:X.z>1}),Z=new p,Qe=new A,$e=N.flatMap(e=>[e.body,e.front,e.char]),et=(e,t)=>{Qe.set(e/window.innerWidth*2-1,-(t/window.innerHeight)*2+1),Z.setFromCamera(Qe,y);let n=Z.intersectObjects($e,!1)[0];return n?n.object.userData.card:-1},Q={chapter:0,focus:0,spin:0,road:0,pointer:{x:0,y:0},hover:-1,rarityHover:null,time:0,mintSpin:0,intro:0},tt={p:new l(0,1.9,11.2),t:new l(0,1.15,0)},nt=Array(K).fill(0);function rt(e){Q.time+=e;let t=Math.min(Math.max(Q.chapter,0),J.length-1),n=Math.min(Math.floor(t),J.length-2),r=Ue(Math.min(1,t-n));N.forEach((e,t)=>{let i=J[n](t,Q),a=J[n+1](t,Q);nt[t]+=(+(Q.hover===t)-nt[t])*.12;let o=nt[t],s=Ue(Math.min(1,Math.max(0,Q.intro*1.6-t*.08))),c=L(i.sc,a.sc,r)*(1+o*.05)*Math.max(1e-4,s),l=Math.sin(Q.time*1.3+t*1.7)*.04,u=L(i.x,a.x,r),d=L(i.z,a.z,r);e.group.position.set(u,L(i.y,a.y,r)+I*c/2+.14+l-(1-s)*1.2,d),e.group.rotation.set(L(i.rx,a.rx,r)-o*Q.pointer.y*.15,i.ry+He(a.ry-i.ry)*r+o*Q.pointer.x*.3,0),e.group.scale.setScalar(c);let f=L(i.dim,a.dim,r);e.front.material.color.setScalar(f),e.char.material.color.setScalar(Math.min(1,f*1.05)),e.holo.material.uniforms.uTilt.value=e.group.rotation.y+Q.pointer.x*.4,e.holo.material.uniforms.uTime.value=Q.time,e.pool.position.set(u,.01,d),e.pool.material.opacity=.5*f*s*Math.max(0,1-L(i.y,a.y,r)*.35)});let i=Math.max(0,1-Math.abs(t-4)*1.6),a=Math.max(1e-4,i*1.32);Q.mintSpin+=e*.35,P.group.visible=i>.001,P.pool.visible=i>.001,P.group.scale.setScalar(a),P.group.position.set(0,I*a/2+.25+Math.sin(Q.time*1.4)*.06,.2),P.group.rotation.set(0,Q.base+Math.sin(Q.mintSpin)*.3,0),P.holo.material.uniforms.uTilt.value=P.group.rotation.y,P.holo.material.uniforms.uTime.value=Q.time,P.pool.position.set(0,.01,.2),P.pool.material.opacity=.7*i;let o=Math.max(0,1-Math.abs(t-3)*1.4);qe.visible=o>.001,R.material.opacity=.9*o,z.forEach((e,t)=>{e.scale.setScalar(o*(1+Math.sin(Q.time*3+t)*.15))});let s=Y[n](Q),c=Y[n+1](Q),l=Q.pointer.x*.35,u=Q.pointer.y*.2;X.set(L(s.p[0],c.p[0],r)+l,L(s.p[1],c.p[1],r)-u,L(s.p[2],c.p[2],r)),tt.p.lerp(X,.08),X.set(L(s.t[0],c.t[0],r),L(s.t[1],c.t[1],r),L(s.t[2],c.t[2],r)),tt.t.lerp(X,.08),y.position.copy(tt.p),y.lookAt(tt.t),T.position.set(Math.sin(Q.time*.4)*7,3,Math.cos(Q.time*.4)*7),E.position.set(Math.sin(Q.time*.4+Math.PI)*7,4,Math.cos(Q.time*.4+Math.PI)*7),ee.rotation.y=Q.time*.05,O.forEach((e,t)=>e.rotation.y=Q.time*.05+t);let d=fe.attributes.position.array;for(let t=1;t<d.length;t+=3)d[t]+=e*.12,d[t]>9&&(d[t]=0);if(fe.attributes.position.needsUpdate=!0,W>0){W=Math.max(0,W-e*.55);for(let t=0;t<1800;t+=3)V[t]+=H[t]*e,V[t+1]+=H[t+1]*e,V[t+2]+=H[t+2]*e,H[t+1]-=4.5*e,H[t]*=.985,H[t+2]*=.985;B.attributes.position.needsUpdate=!0,U.material.opacity=W}G.render()}return Q.base=Math.PI,Q.revealed=!1,{state:Q,update:rt,pick:et,project:Ze,nodes:z,cards:N,cardTop:e=>{let t=N[e];return Ze(X.set(t.group.position.x,t.group.position.y-I*t.group.scale.x/2-.15,t.group.position.z))},mint(e,t){return new Promise(n=>{let r=Q.base,a=Q.revealed?2*F:1.5*F,o=!1,s=performance.now(),c=()=>{let u=Math.min(1,(performance.now()-s)/1800),d=1-(1-u)**3;Q.base=r+a*d,!o&&u>.35&&(o=!0,Me(P,e),Q.revealed=!0,t&&t()),u<1?requestAnimationFrame(c):(Je(new l(0,1.8,.4),i[e].accent),n())};c()})}}}O.registerPlugin(j);var R=(e,t=document)=>t.querySelector(e),z=(e,t=document)=>[...t.querySelectorAll(e)],B=w.length,V=e=>e.toLocaleString(`fr-FR`),H=e=>e.toLocaleString(`fr-FR`,{minimumFractionDigits:2,maximumFractionDigits:2});R(`.roster`).innerHTML=w.map((e,t)=>`<li><button type="button" data-i="${t}" aria-label="${e.name}"><img src="m/streetverse/characters/${e.id}-sm.webp?v=3" alt="" /></button></li>`).join(``),R(`.tiers`).innerHTML=Object.entries(e).map(([e,t])=>`<li data-rarity="${e}" style="color:${t.color}"><b><i></i><span style="color:var(--ink)">${t.label}</span></b><p>${V(t.supply)} cartes · ${(t.supply/re*100).toLocaleString(`fr-FR`,{maximumFractionDigits:1})} %</p><div class="bar"><span style="width:${Math.max(4,t.supply/4600*100)}%"></span></div></li>`).join(``),R(`.card-tags`).innerHTML=w.map(t=>`<span class="card-tag" style="color:${e[t.rarity].color}"><i></i><span style="color:var(--ink)">${t.name}<span class="card-tag__rar"> · ${e[t.rarity].label}</span></span></span>`).join(``),_e(),Ee();var U=new fe({lerp:.075});U.on(`scroll`,j.update),O.ticker.add(e=>U.raf(e*1e3)),O.ticker.lagSmoothing(0),U.stop(),document.body.classList.add(`is-loading`);var W=R(`.menu`),Je=R(`.nav__burger`),G=e=>{W.classList.toggle(`is-open`,e),W.setAttribute(`aria-hidden`,!e),Je.setAttribute(`aria-expanded`,e),document.body.classList.toggle(`menu-open`,e),e?U.stop():U.start()};Je.addEventListener(`click`,()=>G(!0)),R(`.menu__close`).addEventListener(`click`,()=>G(!1)),z(`a[href^="#"]`).forEach(e=>e.addEventListener(`click`,t=>{let n=e.getAttribute(`href`);n.length<2||(t.preventDefault(),W.classList.contains(`is-open`)&&G(!1),U.scrollTo(n===`#top`?0:n,{duration:2.2}))}));var Ye=R(`.wallet-btn`);Ye.addEventListener(`click`,()=>{let e=Ye.classList.toggle(`is-connected`);Ye.querySelector(`span`).textContent=e?`0x7A3F…C91E`:`Connecter le wallet`});var Xe={v:0},K=R(`.loader__arc`),q=R(`.loader__count`),J=(e,t=1.2)=>O.to(Xe,{v:e,duration:t,ease:`power2.out`,onUpdate:()=>{q.textContent=Math.round(Xe.v),K.style.strokeDashoffset=339.3*(1-Xe.v/100)}});J(70,2.5),await Promise.all([`200 64px Urbanist`,`300 64px Urbanist`,`500 30px Urbanist`].map(e=>document.fonts.load(e)));var Y=await qe(R(`.world`),w),X=Y.state;await J(100,.5);var Ze=[`.ch--collection`,`.ch--rarity`,`.ch--roadmap`,`.ch--mint`,`.ch--outro`].map(e=>{let t={v:0};return j.create({trigger:e,start:`top bottom`,end:`top top`,onUpdate:e=>t.v=e.progress}),t}),Z=0,Qe=()=>Ze.reduce((e,t)=>e+t.v,0),$e=j.create({trigger:`.ch--collection`,start:`top top`,end:`bottom bottom`}),et=j.create({trigger:`.ch--roadmap`,start:`top top`,end:`bottom bottom`}),Q=e=>{let t=Math.floor(e),n=e-t,r=Math.min(1,Math.max(0,(n-.3)/.4));return t+r*r*(3-2*r)},tt=R(`.select`),nt=-1;function rt(t){if(t===nt)return;nt=t;let n=w[t],r=e[n.rarity];R(`.select__index`).textContent=String(t+1).padStart(2,`0`),R(`.select__name`).textContent=n.name,R(`.select__rarity`).style.color=r.color,R(`.select__rarity span`).textContent=r.label,R(`.select__supply`).textContent=`${V(r.supply)} exemplaires`,R(`.select__bio`).textContent=n.bio,R(`.select__traits`).innerHTML=Object.entries(n.traits).map(([e,t])=>`<div><dt>${e}</dt><dd>${t}</dd></div>`).join(``),z(`.roster button`).forEach((e,n)=>e.classList.toggle(`is-active`,n===t)),O.fromTo([`.select__name`,`.select__rarity`,`.select__bio`,`.select__traits div`],{y:18,opacity:0,filter:`blur(6px)`},{y:0,opacity:1,filter:`blur(0px)`,duration:.6,stagger:.04,ease:`power3.out`,overwrite:!0})}rt(0);var it=e=>{let t=$e;U.scrollTo(t.start+e/(B-1)*(t.end-t.start)+1,{duration:1.8})};z(`.roster button`).forEach(e=>e.addEventListener(`click`,()=>it(+e.dataset.i))),z(`.tiers li`).forEach(e=>{e.addEventListener(`pointerenter`,()=>X.rarityHover=e.dataset.rarity),e.addEventListener(`pointerleave`,()=>X.rarityHover=null)});var at=R(`.cursor`),ot=R(`.tip`),st=O.quickTo(at,`x`,{duration:.25,ease:`power3.out`}),ct=O.quickTo(at,`y`,{duration:.25,ease:`power3.out`}),lt={x:innerWidth/2,y:innerHeight/2},$=null,ut=0,dt=e=>e.target.closest(`a, button, .select, .mint, .faq, .footer, .tiers, .roster, .nav`);window.addEventListener(`pointermove`,e=>{if(lt={x:e.clientX,y:e.clientY},st(e.clientX),ct(e.clientY),X.pointer.x=e.clientX/innerWidth-.5,X.pointer.y=e.clientY/innerHeight-.5,$){let t=e.clientX-$.x;$.x=e.clientX,ut=t*.006,X.spin+=ut}}),window.addEventListener(`pointerdown`,e=>{dt(e)||Z>.4||($={x:e.clientX,start:e.clientX},at.classList.add(`is-drag`))}),window.addEventListener(`pointerup`,e=>{at.classList.remove(`is-drag`);let t=$?Math.abs(e.clientX-$.start):99;$=null,t<6&&!dt(e)&&X.hover>=0&&Z<2.5&&it(X.hover)});var ft=z(`.card-tag`),pt=z(`.road-label`),mt=z(`.chapters li`),ht=z(`.nav__links a`),gt=performance.now();O.ticker.add(()=>{let t=performance.now(),n=Math.min(.05,(t-gt)/1e3);gt=t,Z+=(Qe()-Z)*.1,X.chapter=Z,$||(ut*=.95,X.spin+=.12*n+ut);let r=$e.progress*(B-1);if(X.focus+=(Q(r)-X.focus)*.12,X.road+=(et.progress-X.road)*.1,X.hover=Z<2.5&&!document.body.classList.contains(`is-loading`)?Y.pick(lt.x,lt.y):-1,at.classList.toggle(`is-card`,X.hover>=0),X.hover>=0){let t=w[X.hover];ot.innerHTML=`${t.name} · <b>${e[t.rarity].label}</b>`,ot.style.transform=`translate(${lt.x+46}px, ${lt.y-14}px)`}ot.classList.toggle(`is-visible`,X.hover>=0),Y.update(n),Z>.5&&Z<1.6&&rt(Math.round(X.focus)%B),tt.style.opacity=Math.max(0,1-Math.abs(Z-1)*2.2);let i=Math.max(0,1-Math.abs(Z-2)*1.8);ft.forEach((e,t)=>{if(i<=0)return e.style.opacity=0;let n=Y.cardTop(t);e.style.opacity=i,e.style.transform=`translate(calc(${n.x}px - 50%), ${n.y}px)`});let a=Math.max(0,1-Math.abs(Z-3)*1.4);pt.forEach((e,t)=>{let n=Y.project(Y.nodes[t].getWorldPosition(Y.nodes[t].position.clone())),r=Math.min(1,Math.max(0,X.road*4.4-t+.7));e.style.opacity=a*r,e.style.transform=`translate(${n.x+22}px, ${n.y-30+(1-r)*20}px)`});let o=Math.min(5,Math.round(Z));mt.forEach((e,t)=>e.classList.toggle(`is-active`,t===o)),ht.forEach((e,t)=>e.classList.toggle(`is-active`,t+1===o))});var _t=1,vt=4212,yt=R(`.mint__total span`),bt=R(`.stepper__value`);z(`.stepper__btn`).forEach(e=>e.addEventListener(`click`,()=>{_t=Math.min(5,Math.max(1,_t+ +e.dataset.step)),bt.textContent=_t,yt.textContent=H(_t*g)}));var xt=()=>{let t=Math.random()*re,n=w.map((t,n)=>({i:n,w:e[t.rarity].supply/w.filter(e=>e.rarity===t.rarity).length}));for(let e of n)if((t-=e.w)<=0)return e.i;return n.length-1},St=R(`.mint__btn`),Ct=R(`.mint__result`);St.addEventListener(`click`,async()=>{St.disabled=!0,Ct.classList.remove(`is-visible`);let t=xt(),n=w[t];await Y.mint(t),vt=Math.min(re,vt+_t),R(`.mint__minted`).textContent=V(vt),R(`.mint__bar span`).style.width=`${vt/re*100}%`,Ct.innerHTML=`<img src="m/streetverse/characters/${n.id}-sm.webp?v=3" alt="" /><p><b>${n.name}</b><span style="color:${e[n.rarity].color}">${e[n.rarity].label}</span> · carte #${String(vt).padStart(4,`0`)}</p>`,Ct.classList.add(`is-visible`),St.disabled=!1,St.lastChild.textContent=` Minter encore`}),z(`.rarity__head, .road__head, .mint, .faq`).forEach(e=>O.from(e.children,{y:40,opacity:0,filter:`blur(8px)`,stagger:.08,duration:1,ease:`power3.out`,scrollTrigger:{trigger:e.closest(`.ch`),start:`top 40%`,once:!0}})),O.timeline({onComplete:()=>{document.body.classList.remove(`is-loading`),U.start(),j.refresh()}}).to(`.loader`,{opacity:0,duration:.8,ease:`power2.inOut`}).set(`.loader`,{display:`none`}).to(X,{intro:1,duration:2.6,ease:`power2.out`},.2).from(`.hero__title .line > span`,{yPercent:110,duration:1.3,stagger:.1,ease:`expo.out`},.7).from([`.hero .eyebrow`,`.hero__lead`,`.hero__ctas`,`.hero__stats div`,`.hero__hint`],{y:30,opacity:0,filter:`blur(8px)`,duration:1,stagger:.08,ease:`power3.out`},1).from(`.nav > *`,{autoAlpha:0,y:-10,duration:.8,stagger:.06},.9).from(`.chapters li`,{scaleY:0,duration:.6,stagger:.05},1.2);